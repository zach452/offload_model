export type UseCaseDimensions = {
  mentalLoadRemoved: number;
  frequency: number;
  completionValue: number;
  agenticAdvantage: number;
  demonstrability: number;
  trustViability: number;
  executionReliability: number;
  personalizationPotential: number;
};

export type CreativeDimensions = {
  occasionClarity: number;
  frictionVisible: number;
  fullActionProof: number;
  legibility: number;
  outcomeReturned: number;
  assuranceAgency: number;
  differentiatedHarkness: number;
};

export type GateKey =
  | "no_clear_job"
  | "no_meaningful_action"
  | "unsupported_capability_claim"
  | "consequential_action_without_control"
  | "indistinguishable_from_generic_chatbot";

export type AuditRaw = {
  useCaseDimensions: UseCaseDimensions;
  creativeDimensions: CreativeDimensions;
  unsupportedCapabilityClaim: boolean;
};

export type DecisionLabel = "SCALE" | "ITERATE" | "REBUILD" | "RETHINK";

export type Band = {
  label: DecisionLabel;
  color: string;
};

export type FinalDecision = {
  rawBand: Band;
  decision: DecisionLabel;
  cappedByGate: boolean;
  fired: GateKey[];
};

export type Quadrant =
  | "SCALE"
  | "IMPROVE_USE_CASE"
  | "REBUILD_CREATIVE"
  | "KILL";

export type JtbdCategory =
  | "travel_coordination"
  | "shopping_subscription_return"
  | "life_project_administration"
  | "research_action";

export type AuditResult = {
  useCase: {
    total: number;
    dimensions: UseCaseDimensions;
  };
  creative: {
    total: number;
    dimensions: CreativeDimensions;
  };
  hardGates: GateKey[];
  decision: DecisionLabel;
  cappedByGate: boolean;
  threeStrengths: string[];
  threeWeaknesses: string[];
  highestLeverageChange: string;
  recommendedNextTest: string;
  improvedCreativeBrief: string;
  confidence: string;
  gapDimension: {
    engine: "useCase" | "creative";
    key: string;
    label: string;
  } | null;
};

export type RebuildBrief = {
  before: string;
  after: string;
  rationale: string;
};

export type SeededAsset = {
  id: string;
  name: string;
  jtbd: JtbdCategory;
  useCaseName: string;
  useCaseDescription: string;
  concept: string;
  copy: string;
  cachedResult: AuditResult;
  cachedRebuild: RebuildBrief;
};
