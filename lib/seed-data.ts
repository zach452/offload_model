import { buildAuditResult } from "./audit";
import type { AuditRaw, CreativeDimensions, RebuildBrief, SeededAsset, UseCaseDimensions } from "./types";

type SeedSource = {
  id: string;
  name: string;
  jtbd: SeededAsset["jtbd"];
  useCaseName: string;
  useCaseDescription: string;
  concept: string;
  copy: string;
  useCaseDimensions: UseCaseDimensions;
  creativeDimensions: CreativeDimensions;
  unsupportedCapabilityClaim: boolean;
  threeStrengths: string[];
  threeWeaknesses: string[];
  highestLeverageChange: string;
  recommendedNextTest: string;
  improvedCreativeBrief: string;
  confidence: string;
  cachedRebuild: RebuildBrief;
};

function toAsset(source: SeedSource): SeededAsset {
  const raw: AuditRaw = {
    useCaseDimensions: source.useCaseDimensions,
    creativeDimensions: source.creativeDimensions,
    unsupportedCapabilityClaim: source.unsupportedCapabilityClaim,
  };

  const cachedResult = buildAuditResult(raw, {
    three_strengths: source.threeStrengths,
    three_weaknesses: source.threeWeaknesses,
    highest_leverage_change: source.highestLeverageChange,
    recommended_next_test: source.recommendedNextTest,
    improved_creative_brief: source.improvedCreativeBrief,
    confidence: source.confidence,
  });

  return {
    id: source.id,
    name: source.name,
    jtbd: source.jtbd,
    useCaseName: source.useCaseName,
    useCaseDescription: source.useCaseDescription,
    concept: source.concept,
    copy: source.copy,
    cachedResult,
    cachedRebuild: source.cachedRebuild,
  };
}

const SEED_SOURCES: SeedSource[] = [
  {
    id: "cancel-subscriptions",
    name: "Cancel My Dead Subscriptions",
    jtbd: "shopping_subscription_return",
    useCaseName: "Cancel unused subscriptions",
    useCaseDescription:
      "Find every subscription the user is still paying for but no longer uses, show what was found, and help the user cancel the ones they approve.",
    concept: "Cancel My Dead Subscriptions",
    copy: "Find every subscription I'm still paying for but no longer use, show me what you found, and help me cancel the ones I approve.",
    useCaseDimensions: {
      mentalLoadRemoved: 5,
      frequency: 4,
      completionValue: 5,
      agenticAdvantage: 5,
      demonstrability: 4,
      trustViability: 3,
      executionReliability: 4,
      personalizationPotential: 3,
    },
    creativeDimensions: {
      occasionClarity: 5,
      frictionVisible: 4,
      fullActionProof: 4,
      legibility: 5,
      outcomeReturned: 3,
      assuranceAgency: 2,
      differentiatedHarkness: 4,
    },
    unsupportedCapabilityClaim: false,
    threeStrengths: [
      "Clear, universally recognizable human problem (money leaking to forgotten subscriptions)",
      "Demonstrates a genuine multi-step action: find, surface, cancel — not just an answer",
      "Strong demo potential for a live Handoff walkthrough",
    ],
    threeWeaknesses: [
      "The approval moment is never shown — the ad implies Hark cancels things on its own",
      "The final outcome (money saved, confirmation) is only implied, not visualized",
      "Trust viability is asserted rather than earned — no evidence of how Hark verifies what's actually unused",
    ],
    highestLeverageChange:
      "Show the specific moment the user reviews and approves the cancellation list before anything happens.",
    recommendedNextTest:
      "A/B test a version with a visible approval checkpoint against the current implied-autonomy cut.",
    improvedCreativeBrief:
      "Open on the same discovery moment, but add a clear mid-sequence beat where Hark presents a list with checkboxes and the user actively taps 'Cancel these 3.' End on a confirmation screen showing dollars saved per month, not just a vague sense of completion.",
    confidence: "High confidence — the use case is strong and well-evidenced; the creative gap is specific and fixable.",
    cachedRebuild: {
      before: "Hark automatically cancels subscriptions for you.",
      after: "Hark finds the money leaking out of your life. You decide what goes. Hark handles the rest.",
      rationale:
        "The rewrite makes user agency the headline instead of an afterthought, directly answering the Assurance + Agency gap without losing the emotional hook of found money.",
    },
  },
  {
    id: "book-miami-trip",
    name: "Book My Trip to Miami",
    jtbd: "travel_coordination",
    useCaseName: "Coordinate a multi-step trip",
    useCaseDescription:
      "Plan and book a trip end-to-end — flights, hotel, and a day-by-day itinerary — coordinating across multiple providers and preferences.",
    concept: "Book My Trip to Miami",
    copy: "Plan my long weekend in Miami: flights that work with my calendar, a hotel near the water, and a loose itinerary. Book what I approve.",
    useCaseDimensions: {
      mentalLoadRemoved: 4,
      frequency: 5,
      completionValue: 4,
      agenticAdvantage: 5,
      demonstrability: 4,
      trustViability: 4,
      executionReliability: 3,
      personalizationPotential: 4,
    },
    creativeDimensions: {
      occasionClarity: 5,
      frictionVisible: 4,
      fullActionProof: 5,
      legibility: 4,
      outcomeReturned: 5,
      assuranceAgency: 4,
      differentiatedHarkness: 3,
    },
    unsupportedCapabilityClaim: false,
    threeStrengths: [
      "Immediately recognizable, high-frequency job that everyone has felt the pain of",
      "Shows the full arc — search, compare, coordinate, book — with a visible approval step",
      "Ends on a concrete, tangible payoff: a finished itinerary the user can act on immediately",
    ],
    threeWeaknesses: [
      "Differentiation from a generic travel-booking assistant could be sharper",
      "Execution reliability across three coordinated providers is asserted more than proven",
      "The personalization signal (why this hotel, this itinerary) is present but understated",
    ],
    highestLeverageChange:
      "Make the personalization visible — show Hark referencing a specific stated preference when it chooses the hotel.",
    recommendedNextTest: "Test a cut that names the exact preference Hark used against the current generic version.",
    improvedCreativeBrief:
      "Keep the structure, but insert one beat where Hark explains its hotel pick by referencing something the user told it earlier — 'near the water, like you asked.' That one line does the differentiation work without adding runtime.",
    confidence: "High confidence — strong use case and strong creative, both well within the evidence provided.",
    cachedRebuild: {
      before: "Hark books your trip for you.",
      after: "Tell Hark what a good trip looks like to you. It finds it, checks with you, and locks it in.",
      rationale:
        "Foregrounds personalization and the approval checkpoint together, closing the small differentiation gap without touching the parts of the creative that already work.",
    },
  },
  {
    id: "future-of-personal-intelligence",
    name: "The Future of Personal Intelligence Is Here",
    jtbd: "research_action",
    useCaseName: "General-purpose personal AI",
    useCaseDescription:
      "An unspecified, broad claim that Hark represents a new era of personal intelligence, without anchoring to a concrete job to be done.",
    concept: "The Future of Personal Intelligence Is Here",
    copy: "A cinematic brand film: sweeping visuals of a person's day, a voiceover about a new era of personal intelligence, and a closing logo card. No specific task is shown.",
    useCaseDimensions: {
      mentalLoadRemoved: 3,
      frequency: 3,
      completionValue: 3,
      agenticAdvantage: 3,
      demonstrability: 3,
      trustViability: 3,
      executionReliability: 3,
      personalizationPotential: 2,
    },
    creativeDimensions: {
      occasionClarity: 2,
      frictionVisible: 3,
      fullActionProof: 2,
      legibility: 5,
      outcomeReturned: 4,
      assuranceAgency: 3,
      differentiatedHarkness: 4,
    },
    unsupportedCapabilityClaim: false,
    threeStrengths: [
      "Visually polished and legible — the craft of the film itself is not in question",
      "Successfully communicates an aspirational brand feeling",
      "Tone is confident and consistent with a premium positioning",
    ],
    threeWeaknesses: [
      "No recognizable job to be done is ever shown — the viewer can't say what Hark actually does",
      "Hark never visibly completes an action; there is nothing to point to as proof of capability",
      "Without a task anchor, the film could be advertising nearly any AI product",
    ],
    highestLeverageChange:
      "Replace the abstract montage with one concrete, specific task shown start to finish.",
    recommendedNextTest:
      "Test this brand film against a task-anchored cut of equal production value to isolate the effect of specificity.",
    improvedCreativeBrief:
      "Keep the visual polish and voiceover confidence, but ground the middle third in one real task — picking a single moment where Hark visibly finds something, asks for approval, and completes it — before returning to the aspirational close.",
    confidence: "Medium confidence — the gap is structural and consistent, but craft quality makes some dimensions harder to score cleanly.",
    cachedRebuild: {
      before: "The future of personal intelligence is here.",
      after: "Watch Hark clear your inbox before your coffee's done. That's the future, happening now.",
      rationale:
        "Swaps an unfalsifiable abstraction for one demonstrable moment, giving the film an Occasion Clarity and Full-Action Proof anchor it currently lacks entirely.",
    },
  },
  {
    id: "save-hours-every-week",
    name: "Hark Can Save You Hours Every Week",
    jtbd: "life_project_administration",
    useCaseName: "General time-savings claim",
    useCaseDescription:
      "A static ad asserting a broad time-savings benefit without demonstrating a specific action Hark performs.",
    concept: "Hark Can Save You Hours Every Week",
    copy: "A static social ad: bold headline 'Hark can save you hours every week,' a screenshot of a generic chat interface, and a download CTA.",
    useCaseDimensions: {
      mentalLoadRemoved: 4,
      frequency: 4,
      completionValue: 4,
      agenticAdvantage: 4,
      demonstrability: 4,
      trustViability: 4,
      executionReliability: 4,
      personalizationPotential: 4,
    },
    creativeDimensions: {
      occasionClarity: 4,
      frictionVisible: 3,
      fullActionProof: 3,
      legibility: 3,
      outcomeReturned: 2,
      assuranceAgency: 3,
      differentiatedHarkness: 2,
    },
    unsupportedCapabilityClaim: false,
    threeStrengths: [
      "The headline promise (hours saved every week) is a strong, relatable hook",
      "The underlying use case, once specified, has genuine strategic merit",
      "Format is cheap to produce and easy to test at scale",
    ],
    threeWeaknesses: [
      "The screenshot shown is a generic chat interface indistinguishable from any AI assistant",
      "No specific action or outcome is depicted — 'hours saved' is asserted, not shown",
      "Nothing in the creative could not be true of a competitor's product with the logo swapped",
    ],
    highestLeverageChange:
      "Replace the generic chat screenshot with a screenshot of one specific completed action unique to Hark.",
    recommendedNextTest:
      "Test the current generic-screenshot version against a version showing one real completed task side by side.",
    improvedCreativeBrief:
      "Keep the headline — it tests well — but replace the chat screenshot with a before/after: a cluttered inbox or task list on the left, a single Hark-completed action with a visible approval step on the right. Make the 'hours saved' claim traceable to something the viewer can see.",
    confidence: "High confidence — the gate is unambiguous and the fix is a straightforward asset swap.",
    cachedRebuild: {
      before: "Hark can save you hours every week.",
      after: "One approval. One task, gone. That's an hour back, every day.",
      rationale:
        "Anchors the time-savings claim to a single visible, specific completed action, replacing the generic-chatbot screenshot signal that fired the differentiation gate.",
    },
  },
];

export const SEEDED_ASSETS: SeededAsset[] = SEED_SOURCES.map(toAsset);

export function getSeededAsset(id: string): SeededAsset | undefined {
  return SEEDED_ASSETS.find((a) => a.id === id);
}
