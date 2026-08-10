import Anthropic from "@anthropic-ai/sdk";

let client: Anthropic | null = null;

export function getAnthropicClient(): Anthropic {
  if (!client) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      throw new Error("ANTHROPIC_API_KEY is not set");
    }
    client = new Anthropic({ apiKey });
  }
  return client;
}

export const CLAUDE_MODEL = "claude-sonnet-5";

export const AUDIT_OUTPUT_SCHEMA = {
  type: "json_schema" as const,
  schema: {
    type: "object",
    properties: {
      use_case_dimensions: {
        type: "object",
        properties: {
          mental_load_removed: { type: "integer" },
          frequency: { type: "integer" },
          completion_value: { type: "integer" },
          agentic_advantage: { type: "integer" },
          demonstrability: { type: "integer" },
          trust_viability: { type: "integer" },
          execution_reliability: { type: "integer" },
          personalization_potential: { type: "integer" },
        },
        required: [
          "mental_load_removed",
          "frequency",
          "completion_value",
          "agentic_advantage",
          "demonstrability",
          "trust_viability",
          "execution_reliability",
          "personalization_potential",
        ],
        additionalProperties: false,
      },
      creative_dimensions: {
        type: "object",
        properties: {
          occasion_clarity: { type: "integer" },
          friction_visible: { type: "integer" },
          full_action_proof: { type: "integer" },
          legibility: { type: "integer" },
          outcome_returned: { type: "integer" },
          assurance_agency: { type: "integer" },
          differentiated_harkness: { type: "integer" },
        },
        required: [
          "occasion_clarity",
          "friction_visible",
          "full_action_proof",
          "legibility",
          "outcome_returned",
          "assurance_agency",
          "differentiated_harkness",
        ],
        additionalProperties: false,
      },
      unsupported_capability_claim: { type: "boolean" },
      three_strengths: { type: "array", items: { type: "string" } },
      three_weaknesses: { type: "array", items: { type: "string" } },
      highest_leverage_change: { type: "string" },
      recommended_next_test: { type: "string" },
      improved_creative_brief: { type: "string" },
      confidence: { type: "string" },
    },
    required: [
      "use_case_dimensions",
      "creative_dimensions",
      "unsupported_capability_claim",
      "three_strengths",
      "three_weaknesses",
      "highest_leverage_change",
      "recommended_next_test",
      "improved_creative_brief",
      "confidence",
    ],
    additionalProperties: false,
  },
};

export const REBUILD_OUTPUT_SCHEMA = {
  type: "json_schema" as const,
  schema: {
    type: "object",
    properties: {
      before: { type: "string" },
      after: { type: "string" },
      rationale: { type: "string" },
    },
    required: ["before", "after", "rationale"],
    additionalProperties: false,
  },
};
