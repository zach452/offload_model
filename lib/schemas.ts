import { z } from "zod";

const rating = z.number().int().min(1).max(5);

export const ClaudeAuditResponseSchema = z.object({
  use_case_dimensions: z.object({
    mental_load_removed: rating,
    frequency: rating,
    completion_value: rating,
    agentic_advantage: rating,
    demonstrability: rating,
    trust_viability: rating,
    execution_reliability: rating,
    personalization_potential: rating,
  }),
  creative_dimensions: z.object({
    occasion_clarity: rating,
    friction_visible: rating,
    full_action_proof: rating,
    legibility: rating,
    outcome_returned: rating,
    assurance_agency: rating,
    differentiated_harkness: rating,
  }),
  unsupported_capability_claim: z.boolean(),
  three_strengths: z.array(z.string()).min(1).max(6),
  three_weaknesses: z.array(z.string()).min(1).max(6),
  highest_leverage_change: z.string(),
  recommended_next_test: z.string(),
  improved_creative_brief: z.string(),
  confidence: z.string(),
});

export type ClaudeAuditResponse = z.infer<typeof ClaudeAuditResponseSchema>;

export const ClaudeRebuildResponseSchema = z.object({
  before: z.string(),
  after: z.string(),
  rationale: z.string(),
});

export type ClaudeRebuildResponse = z.infer<typeof ClaudeRebuildResponseSchema>;

export const AuditRequestSchema = z.object({
  useCase: z.object({
    name: z.string().min(1),
    description: z.string().min(1),
  }),
  creative: z.object({
    concept: z.string().min(1),
    copy: z.string().optional().default(""),
    imageBase64: z.string().optional(),
  }),
  capabilityContext: z.string().optional().default(""),
  seededAssetId: z.string().optional(),
});

export type AuditRequest = z.infer<typeof AuditRequestSchema>;

export const RebuildRequestSchema = z.object({
  useCaseName: z.string().min(1),
  concept: z.string().min(1),
  copy: z.string().optional().default(""),
  highestLeverageChange: z.string().min(1),
  gapDimensionLabel: z.string().optional().default(""),
  seededAssetId: z.string().optional(),
});

export type RebuildRequest = z.infer<typeof RebuildRequestSchema>;
