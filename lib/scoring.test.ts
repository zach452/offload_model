import { describe, expect, it } from "vitest";
import {
  OFFLOAD_WEIGHTS,
  USE_CASE_WEIGHTS,
  band,
  checkGates,
  finalDecision,
  quadrant,
  scoreCreative,
  scoreUseCase,
} from "./scoring";
import type { CreativeDimensions, UseCaseDimensions } from "./types";

function sum(weights: Record<string, number>): number {
  return Object.values(weights).reduce((a, b) => a + b, 0);
}

describe("weights sum to 1.0", () => {
  it("use case weights sum to 1.0", () => {
    expect(sum(USE_CASE_WEIGHTS)).toBeCloseTo(1.0, 10);
  });

  it("creative weights sum to 1.0", () => {
    expect(sum(OFFLOAD_WEIGHTS)).toBeCloseTo(1.0, 10);
  });
});

const perfectUseCase: UseCaseDimensions = {
  mentalLoadRemoved: 5,
  frequency: 5,
  completionValue: 5,
  agenticAdvantage: 5,
  demonstrability: 5,
  trustViability: 5,
  executionReliability: 5,
  personalizationPotential: 5,
};

const perfectCreative: CreativeDimensions = {
  occasionClarity: 5,
  frictionVisible: 5,
  fullActionProof: 5,
  legibility: 5,
  outcomeReturned: 5,
  assuranceAgency: 5,
  differentiatedHarkness: 5,
};

describe("scoreUseCase / scoreCreative", () => {
  it("perfect scores produce 100", () => {
    expect(scoreUseCase(perfectUseCase)).toBe(100);
    expect(scoreCreative(perfectCreative)).toBe(100);
  });

  it("all-zero scores produce 0", () => {
    const zeroUseCase = Object.fromEntries(
      Object.keys(perfectUseCase).map((k) => [k, 0]),
    ) as unknown as UseCaseDimensions;
    expect(scoreUseCase(zeroUseCase)).toBe(0);
  });
});

describe("band", () => {
  it("bands scores into the correct ranges", () => {
    expect(band(90).label).toBe("SCALE");
    expect(band(85).label).toBe("SCALE");
    expect(band(78).label).toBe("ITERATE");
    expect(band(60).label).toBe("REBUILD");
    expect(band(30).label).toBe("RETHINK");
  });
});

describe("checkGates / finalDecision", () => {
  it("caps SCALE to ITERATE when a gate fires", () => {
    const raw = {
      useCaseDimensions: perfectUseCase,
      creativeDimensions: { ...perfectCreative, assuranceAgency: 2 },
      unsupportedCapabilityClaim: false,
    };
    const gates = checkGates(raw);
    expect(gates.passed).toBe(false);
    expect(gates.fired).toContain("consequential_action_without_control");

    const decision = finalDecision(raw);
    expect(decision.cappedByGate).toBe(true);
    expect(decision.decision).toBe("ITERATE");
  });

  it("does not cap a decision that's already below SCALE", () => {
    const raw = {
      useCaseDimensions: perfectUseCase,
      creativeDimensions: { ...perfectCreative, occasionClarity: 2, fullActionProof: 2 },
      unsupportedCapabilityClaim: false,
    };
    const decision = finalDecision(raw);
    // fullActionProof=2 pulls creative score well below SCALE already
    expect(decision.cappedByGate).toBe(false);
    expect(decision.fired.length).toBeGreaterThan(0);
  });

  it("passes with no gates fired on a strong asset", () => {
    const raw = {
      useCaseDimensions: perfectUseCase,
      creativeDimensions: perfectCreative,
      unsupportedCapabilityClaim: false,
    };
    const decision = finalDecision(raw);
    expect(decision.fired).toHaveLength(0);
    expect(decision.decision).toBe("SCALE");
  });
});

describe("quadrant", () => {
  it("places high/high in SCALE", () => {
    expect(quadrant(87, 88)).toBe("SCALE");
  });
  it("places high use-case / low creative in REBUILD_CREATIVE", () => {
    expect(quadrant(87, 60)).toBe("REBUILD_CREATIVE");
  });
  it("places low use-case / high creative in IMPROVE_USE_CASE", () => {
    expect(quadrant(50, 80)).toBe("IMPROVE_USE_CASE");
  });
  it("places low/low in KILL", () => {
    expect(quadrant(40, 40)).toBe("KILL");
  });
});
