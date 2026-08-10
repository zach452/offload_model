import { NextResponse } from "next/server";
import { buildAuditResult, claudeResponseToRaw } from "@/lib/audit";
import { AUDIT_OUTPUT_SCHEMA, CLAUDE_MODEL, getAnthropicClient } from "@/lib/anthropic";
import { AuditRequestSchema, ClaudeAuditResponseSchema } from "@/lib/schemas";
import { OFFLOAD_SYSTEM_PROMPT } from "@/lib/system-prompt";
import { getSeededAsset } from "@/lib/seed-data";
import type { AuditResult } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 30;

function buildUserMessage(input: {
  useCase: { name: string; description: string };
  creative: { concept: string; copy?: string };
  capabilityContext?: string;
}): Array<{ type: "text"; text: string } | { type: "image"; source: { type: "base64"; media_type: "image/png" | "image/jpeg" | "image/gif" | "image/webp"; data: string } }> {
  const parts: Array<{ type: "text"; text: string }> = [
    {
      type: "text",
      text: [
        `USE CASE NAME: ${input.useCase.name}`,
        `USE CASE DESCRIPTION: ${input.useCase.description}`,
        ``,
        `CREATIVE CONCEPT: ${input.creative.concept}`,
        input.creative.copy ? `CREATIVE COPY: ${input.creative.copy}` : "",
        ``,
        `CAPABILITY CONTEXT (what Hark is actually confirmed to be able to do; treat anything outside this as unverified): ${
          input.capabilityContext && input.capabilityContext.trim().length > 0
            ? input.capabilityContext
            : "No capability context was supplied. Treat any specific product capability claimed by the creative as unverified."
        }`,
      ]
        .filter(Boolean)
        .join("\n"),
    },
  ];
  return parts;
}

async function callClaude(input: {
  useCase: { name: string; description: string };
  creative: { concept: string; copy?: string; imageBase64?: string };
  capabilityContext?: string;
}) {
  const client = getAnthropicClient();

  const content = buildUserMessage(input);
  if (input.creative.imageBase64) {
    content.push({
      type: "image",
      source: {
        type: "base64",
        media_type: "image/png",
        data: input.creative.imageBase64,
      },
    });
  }

  const response = await client.messages.create({
    model: CLAUDE_MODEL,
    max_tokens: 4096,
    system: OFFLOAD_SYSTEM_PROMPT,
    output_config: { format: AUDIT_OUTPUT_SCHEMA },
    messages: [{ role: "user", content }],
  });

  const textBlock = response.content.find((b) => b.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("No text content in Claude response");
  }

  const parsed = JSON.parse(textBlock.text);
  return ClaudeAuditResponseSchema.parse(parsed);
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parseResult = AuditRequestSchema.safeParse(body);
  if (!parseResult.success) {
    return NextResponse.json(
      { error: "Invalid request", details: parseResult.error.flatten() },
      { status: 400 },
    );
  }

  const input = parseResult.data;

  let claudeResponse;
  try {
    claudeResponse = await callClaude(input);
  } catch {
    try {
      claudeResponse = await callClaude(input);
    } catch (secondError) {
      const fallback = input.seededAssetId ? getSeededAsset(input.seededAssetId) : undefined;
      if (fallback) {
        return NextResponse.json({
          result: fallback.cachedResult,
          source: "cached-fallback",
        });
      }
      console.error("OFFLOAD audit failed after retry", secondError);
      return NextResponse.json(
        { error: "The audit engine could not produce a valid result. Please try again." },
        { status: 502 },
      );
    }
  }

  const raw = claudeResponseToRaw(claudeResponse);
  const result: AuditResult = buildAuditResult(raw, claudeResponse);

  return NextResponse.json({ result, source: "live" });
}
