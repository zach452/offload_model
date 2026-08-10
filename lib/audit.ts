import {
  CREATIVE_DIMENSION_LABELS,
  USE_CASE_DIMENSION_LABELS,
  finalDecision,
  scoreCreative,
  scoreUseCase,
} from "./scoring";
import type { ClaudeAuditResponse } from "./schemas";
import type { AuditRaw, AuditResult, CreativeDimensions, UseCaseDimensions } from "./types";

export function claudeResponseToRaw(r: ClaudeAuditResponse): AuditRaw {
  const useCaseDimensions: UseCaseDimensions = {
    mentalLoadRemoved: r.use_case_dimensions.mental_load_removed,
    frequency: r.use_case_dimensions.frequency,
    completionValue: r.use_case_dimensions.completion_value,
    agenticAdvantage: r.use_case_dimensions.agentic_advantage,
    demonstrability: r.use_case_dimensions.demonstrability,
    trustViability: r.use_case_dimensions.trust_viability,
    executionReliability: r.use_case_dimensions.execution_reliability,
    personalizationPotential: r.use_case_dimensions.personalization_potential,
  };

  const creativeDimensions: CreativeDimensions = {
    occasionClarity: r.creative_dimensions.occasion_clarity,
    frictionVisible: r.creative_dimensions.friction_visible,
    fullActionProof: r.creative_dimensions.full_action_proof,
    legibility: r.creative_dimensions.legibility,
    outcomeReturned: r.creative_dimensions.outcome_returned,
    assuranceAgency: r.creative_dimensions.assurance_agency,
    differentiatedHarkness: r.creative_dimensions.differentiated_harkness,
  };

  return {
    useCaseDimensions,
    creativeDimensions,
    unsupportedCapabilityClaim: r.unsupported_capability_claim,
  };
}

function findGapDimension(
  raw: AuditRaw,
): AuditResult["gapDimension"] {
  let lowestKey: string | null = null;
  let lowestEngine: "useCase" | "creative" = "creative";
  let lowestValue = 6;
  let lowestWeight = 0;

  for (const [key, value] of Object.entries(raw.creativeDimensions)) {
    const weight = { occasionClarity: 0.15, frictionVisible: 0.15, fullActionProof: 0.2, legibility: 0.1, outcomeReturned: 0.15, assuranceAgency: 0.15, differentiatedHarkness: 0.1 }[key as keyof CreativeDimensions];
    if (value < lowestValue || (value === lowestValue && weight > lowestWeight)) {
      lowestValue = value;
      lowestKey = key;
      lowestEngine = "creative";
      lowestWeight = weight;
    }
  }

  if (!lowestKey) return null;

  return {
    engine: lowestEngine,
    key: lowestKey,
    label: CREATIVE_DIMENSION_LABELS[lowestKey as keyof CreativeDimensions],
  };
}

export function buildAuditResult(
  raw: AuditRaw,
  claude: Pick<
    ClaudeAuditResponse,
    | "three_strengths"
    | "three_weaknesses"
    | "highest_leverage_change"
    | "recommended_next_test"
    | "improved_creative_brief"
    | "confidence"
  >,
): AuditResult {
  const useCaseTotal = scoreUseCase(raw.useCaseDimensions);
  const creativeTotal = scoreCreative(raw.creativeDimensions);
  const decision = finalDecision(raw);

  return {
    useCase: { total: useCaseTotal, dimensions: raw.useCaseDimensions },
    creative: { total: creativeTotal, dimensions: raw.creativeDimensions },
    hardGates: decision.fired,
    decision: decision.decision,
    cappedByGate: decision.cappedByGate,
    threeStrengths: claude.three_strengths.slice(0, 3),
    threeWeaknesses: claude.three_weaknesses.slice(0, 3),
    highestLeverageChange: claude.highest_leverage_change,
    recommendedNextTest: claude.recommended_next_test,
    improvedCreativeBrief: claude.improved_creative_brief,
    confidence: claude.confidence,
    gapDimension: findGapDimension(raw),
  };
}

export { USE_CASE_DIMENSION_LABELS };
