import type {
  AuditRaw,
  Band,
  CreativeDimensions,
  DecisionLabel,
  FinalDecision,
  GateKey,
  Quadrant,
  UseCaseDimensions,
} from "./types";

export const USE_CASE_WEIGHTS: Record<keyof UseCaseDimensions, number> = {
  mentalLoadRemoved: 0.2,
  frequency: 0.15,
  completionValue: 0.15,
  agenticAdvantage: 0.15,
  demonstrability: 0.1,
  trustViability: 0.1,
  executionReliability: 0.1,
  personalizationPotential: 0.05,
} as const;

export const OFFLOAD_WEIGHTS: Record<keyof CreativeDimensions, number> = {
  occasionClarity: 0.15,
  frictionVisible: 0.15,
  fullActionProof: 0.2,
  legibility: 0.1,
  outcomeReturned: 0.15,
  assuranceAgency: 0.15,
  differentiatedHarkness: 0.1,
} as const;

export const USE_CASE_DIMENSION_LABELS: Record<keyof UseCaseDimensions, string> = {
  mentalLoadRemoved: "Mental Load Removed",
  frequency: "Frequency / Recurrence",
  completionValue: "Completion Value",
  agenticAdvantage: "Agentic Advantage",
  demonstrability: "Demonstrability",
  trustViability: "Trust Viability",
  executionReliability: "Execution Reliability",
  personalizationPotential: "Personalization Potential",
};

export const CREATIVE_DIMENSION_LABELS: Record<keyof CreativeDimensions, string> = {
  occasionClarity: "Occasion Clarity",
  frictionVisible: "Friction Made Visible",
  fullActionProof: "Full-Action Proof",
  legibility: "Legibility",
  outcomeReturned: "Outcome Returned",
  assuranceAgency: "Assurance + Agency",
  differentiatedHarkness: "Differentiated Hark-ness",
};

function weightedScore<T extends Record<string, number>>(
  dimensions: T,
  weights: Record<keyof T, number>,
): number {
  let total = 0;
  for (const key of Object.keys(weights) as (keyof T)[]) {
    const rating = dimensions[key];
    total += (rating / 5) * weights[key];
  }
  return Math.round(total * 100);
}

export function scoreUseCase(d: UseCaseDimensions): number {
  return weightedScore(d, USE_CASE_WEIGHTS);
}

export function scoreCreative(d: CreativeDimensions): number {
  return weightedScore(d, OFFLOAD_WEIGHTS);
}

export function band(score: number): Band {
  if (score >= 85) return { label: "SCALE", color: "#16a34a" };
  if (score >= 70) return { label: "ITERATE", color: "#d97706" };
  if (score >= 55) return { label: "REBUILD", color: "#ea580c" };
  return { label: "RETHINK", color: "#dc2626" };
}

export function checkGates(r: AuditRaw): { passed: boolean; fired: GateKey[] } {
  const fired: GateKey[] = [];
  const { creativeDimensions, unsupportedCapabilityClaim } = r;

  if (creativeDimensions.occasionClarity <= 2) fired.push("no_clear_job");
  if (creativeDimensions.fullActionProof <= 2) fired.push("no_meaningful_action");
  if (unsupportedCapabilityClaim) fired.push("unsupported_capability_claim");
  if (creativeDimensions.assuranceAgency <= 2) fired.push("consequential_action_without_control");
  if (creativeDimensions.differentiatedHarkness <= 2) fired.push("indistinguishable_from_generic_chatbot");

  return { passed: fired.length === 0, fired };
}

export function finalDecision(r: AuditRaw): FinalDecision {
  const creativeScore = scoreCreative(r.creativeDimensions);
  const rawBand = band(creativeScore);
  const { fired } = checkGates(r);
  const cappedByGate = fired.length > 0 && rawBand.label === "SCALE";

  let decision: DecisionLabel = rawBand.label;
  if (cappedByGate) {
    decision = "ITERATE";
  }

  return { rawBand, decision, cappedByGate, fired };
}

export function quadrant(uc: number, cr: number, mid = 70): Quadrant {
  const highUseCase = uc >= mid;
  const highCreative = cr >= mid;

  if (highUseCase && highCreative) return "SCALE";
  if (highUseCase && !highCreative) return "REBUILD_CREATIVE";
  if (!highUseCase && highCreative) return "IMPROVE_USE_CASE";
  return "KILL";
}

export const GATE_LABELS: Record<GateKey, string> = {
  no_clear_job: "No recognizable job (Occasion Clarity ≤ 2)",
  no_meaningful_action: "Never demonstrates meaningful action or completion (Full-Action Proof ≤ 2)",
  unsupported_capability_claim: "Makes a product claim not supported by supplied capability context",
  consequential_action_without_control: "Shows consequential autonomy without visible user control (Assurance + Agency ≤ 2)",
  indistinguishable_from_generic_chatbot: "Could run unchanged for any AI assistant (Differentiated Hark-ness ≤ 2)",
};

export const QUADRANT_LABELS: Record<Quadrant, string> = {
  SCALE: "Scale",
  IMPROVE_USE_CASE: "Improve / Validate the Use Case",
  REBUILD_CREATIVE: "Rebuild Creative",
  KILL: "Kill",
};
