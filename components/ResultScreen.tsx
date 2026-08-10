"use client";

import { ArrowRight, RotateCcw, Sparkles, ThumbsDown, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DimensionBars, type DimensionRow } from "@/components/DimensionBars";
import { GateBanner } from "@/components/GateBanner";
import { QuadrantChart } from "@/components/QuadrantChart";
import { ScoreRing } from "@/components/ScoreRing";
import {
  CREATIVE_DIMENSION_LABELS,
  USE_CASE_DIMENSION_LABELS,
  band,
} from "@/lib/scoring";
import type { AuditResult } from "@/lib/types";
import { cn } from "@/lib/utils";

function useCaseStrengthLabel(score: number): string {
  if (score >= 85) return "Strong";
  if (score >= 70) return "Promising";
  if (score >= 55) return "Moderate";
  return "Weak";
}

export function ResultScreen({
  result,
  useCaseName,
  jtbdLabel,
  onGenerateRebuild,
  rebuildRequested,
  onReset,
  resultSource,
}: {
  result: AuditResult;
  useCaseName: string;
  jtbdLabel: string;
  onGenerateRebuild: () => void;
  rebuildRequested: boolean;
  onReset: () => void;
  resultSource: "live" | "cached" | "cached-fallback" | null;
}) {
  const decisionBand = band(result.creative.total);
  const useCaseRows: DimensionRow[] = Object.entries(result.useCase.dimensions).map(([key, value]) => ({
    key,
    label: USE_CASE_DIMENSION_LABELS[key as keyof typeof USE_CASE_DIMENSION_LABELS],
    value,
  }));
  const creativeRows: DimensionRow[] = Object.entries(result.creative.dimensions).map(([key, value]) => ({
    key,
    label: CREATIVE_DIMENSION_LABELS[key as keyof typeof CREATIVE_DIMENSION_LABELS],
    value,
    isGap: result.gapDimension?.key === key,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-2 font-semibold">
            OFFLOAD Audit
          </p>
          <h2 className="font-display text-2xl mt-0.5">{useCaseName}</h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs uppercase tracking-wide text-muted-2 border border-border rounded-full px-3 py-1">
            {jtbdLabel}
          </span>
          <Button variant="ghost" size="sm" onClick={onReset}>
            <RotateCcw className="h-3.5 w-3.5" />
            New audit
          </Button>
        </div>
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-6 sm:p-8 space-y-8">
          {/* Score rings */}
          <div className="grid sm:grid-cols-2 gap-8 place-items-center py-2">
            <ScoreRing
              label="Use-Case Opportunity"
              score={result.useCase.total}
              sublabel={useCaseStrengthLabel(result.useCase.total)}
              color="#e0a339"
            />
            <ScoreRing
              label="Creative OFFLOAD Score"
              score={result.creative.total}
              sublabel={result.decision}
              color={decisionBand.color}
            />
          </div>

          <GateBanner fired={result.hardGates} cappedByGate={result.cappedByGate} />

          {/* Dimension bars */}
          <div className="grid md:grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-6">
            <DimensionBars title="Use-Case Opportunity" rows={useCaseRows} />
            <DimensionBars title="Creative OFFLOAD Score" rows={creativeRows} />
          </div>

          {/* Quadrant */}
          <div className="border-t border-border pt-6 flex flex-col items-center">
            <p className="text-xs uppercase tracking-[0.15em] text-muted-2 font-semibold mb-4 self-start">
              Use Case × Creative
            </p>
            <QuadrantChart useCaseScore={result.useCase.total} creativeScore={result.creative.total} />
          </div>

          {/* Strengths / weaknesses */}
          <div className="grid md:grid-cols-2 gap-6 border-t border-border pt-6">
            <div className="space-y-2.5">
              <p className="text-xs uppercase tracking-[0.15em] text-scale font-semibold flex items-center gap-1.5">
                <ThumbsUp className="h-3.5 w-3.5" /> What&apos;s working
              </p>
              <ul className="space-y-2">
                {result.threeStrengths.map((s, i) => (
                  <li key={i} className="text-sm text-muted flex gap-2">
                    <span className="text-scale">•</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2.5">
              <p className="text-xs uppercase tracking-[0.15em] text-rethink font-semibold flex items-center gap-1.5">
                <ThumbsDown className="h-3.5 w-3.5" /> What to change
              </p>
              <ul className="space-y-2">
                {result.threeWeaknesses.map((w, i) => (
                  <li key={i} className="text-sm text-muted flex gap-2">
                    <span className="text-rethink">•</span>
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Next test */}
          <div className="border-t border-border pt-6 flex items-start gap-3">
            <ArrowRight className="h-4 w-4 text-accent shrink-0 mt-0.5" />
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-accent font-semibold">
                Next Test
              </p>
              <p className="text-sm mt-1 text-foreground">{result.recommendedNextTest}</p>
            </div>
          </div>

          <div className="rounded-lg bg-surface-2 border border-border px-4 py-3">
            <p className="text-xs uppercase tracking-wide text-muted-2 font-semibold mb-1">
              Highest-leverage change
            </p>
            <p className="text-sm">{result.highestLeverageChange}</p>
          </div>

          {/* CTA */}
          <div className="border-t border-border pt-6 flex flex-col items-center gap-3">
            <Button size="lg" onClick={onGenerateRebuild} disabled={rebuildRequested}>
              <Sparkles className="h-4 w-4" />
              Generate Rebuild
            </Button>
            <p className="text-xs text-muted-2 text-center max-w-md">
              Darkroom analysis, not a Hark-approved claim. Confidence: {result.confidence}
            </p>
          </div>
        </CardContent>
      </Card>

      <p
        className={cn(
          "text-center text-xs text-muted-2",
          resultSource === "cached-fallback" && "opacity-0 select-none pointer-events-none",
        )}
      >
        {resultSource === "cached" ? "Demo mode — cached result, no live request made." : " "}
      </p>
    </div>
  );
}
