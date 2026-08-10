import { NextResponse } from "next/server";
import { CLAUDE_MODEL, REBUILD_OUTPUT_SCHEMA, getAnthropicClient } from "@/lib/anthropic";
import { ClaudeRebuildResponseSchema, RebuildRequestSchema } from "@/lib/schemas";
import { OFFLOAD_REBUILD_SYSTEM_PROMPT } from "@/lib/system-prompt";
import { getSeededAsset } from "@/lib/seed-data";

export const runtime = "nodejs";
export const maxDuration = 30;

async function callClaude(input: {
  useCaseName: string;
  concept: string;
  copy?: string;
  highestLeverageChange: string;
  gapDimensionLabel?: string;
}) {
  const client = getAnthropicClient();

  const text = [
    `USE CASE: ${input.useCaseName}`,
    `ORIGINAL CREATIVE CONCEPT: ${input.concept}`,
    input.copy ? `ORIGINAL COPY: ${input.copy}` : "",
    `HIGHEST-LEVERAGE WEAKNESS TO FIX: ${input.highestLeverageChange}`,
    input.gapDimensionLabel ? `WEAKEST DIMENSION: ${input.gapDimensionLabel}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const response = await client.messages.create({
    model: CLAUDE_MODEL,
    max_tokens: 1024,
    system: OFFLOAD_REBUILD_SYSTEM_PROMPT,
    output_config: { format: REBUILD_OUTPUT_SCHEMA },
    messages: [{ role: "user", content: text }],
  });

  const textBlock = response.content.find((b) => b.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("No text content in Claude response");
  }

  const parsed = JSON.parse(textBlock.text);
  return ClaudeRebuildResponseSchema.parse(parsed);
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parseResult = RebuildRequestSchema.safeParse(body);
  if (!parseResult.success) {
    return NextResponse.json(
      { error: "Invalid request", details: parseResult.error.flatten() },
      { status: 400 },
    );
  }

  const input = parseResult.data;

  try {
    const brief = await callClaude(input);
    return NextResponse.json({ brief, source: "live" });
  } catch {
    try {
      const brief = await callClaude(input);
      return NextResponse.json({ brief, source: "live" });
    } catch (secondError) {
      const fallback = input.seededAssetId ? getSeededAsset(input.seededAssetId) : undefined;
      if (fallback) {
        return NextResponse.json({ brief: fallback.cachedRebuild, source: "cached-fallback" });
      }
      console.error("OFFLOAD rebuild failed after retry", secondError);
      return NextResponse.json(
        { error: "The rebuild engine could not produce a valid result. Please try again." },
        { status: 502 },
      );
    }
  }
}
