"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { PrivacyBanner } from "@/components/PrivacyBanner";
import { CreativeInput, type CreativeInputValue } from "@/components/CreativeInput";
import { UseCaseInput, type UseCaseInputValue } from "@/components/UseCaseInput";
import { ConsentGate } from "@/components/ConsentGate";
import { LoadingState } from "@/components/LoadingState";
import { ErrorState } from "@/components/ErrorState";
import { ResultScreen } from "@/components/ResultScreen";
import { RebuildModal } from "@/components/RebuildModal";
import { DEFAULT_CAPABILITY_CONTEXT, JTBD_LABELS } from "@/lib/constants";
import { SEEDED_ASSETS, getSeededAsset } from "@/lib/seed-data";
import type { AuditResult, RebuildBrief } from "@/lib/types";

type Step = "input" | "loading" | "result" | "error";
type ResultSource = "live" | "cached" | "cached-fallback" | null;

const FIRST_ASSET = SEEDED_ASSETS[0];

function defaultCreative(): CreativeInputValue {
  return {
    mode: "seeded",
    seededAssetId: FIRST_ASSET.id,
    concept: FIRST_ASSET.concept,
    copy: FIRST_ASSET.copy,
  };
}

function defaultUseCase(): UseCaseInputValue {
  return {
    jtbd: FIRST_ASSET.jtbd,
    name: FIRST_ASSET.useCaseName,
    description: FIRST_ASSET.useCaseDescription,
  };
}

async function fetchWithTimeout(url: string, options: RequestInit, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default function Home() {
  const [demoMode, setDemoMode] = useState(true);
  const [creative, setCreative] = useState<CreativeInputValue>(defaultCreative);
  const [useCase, setUseCase] = useState<UseCaseInputValue>(defaultUseCase);
  const [capabilityContext, setCapabilityContext] = useState(DEFAULT_CAPABILITY_CONTEXT);
  const [consented, setConsented] = useState(false);

  const [step, setStep] = useState<Step>("input");
  const [result, setResult] = useState<AuditResult | null>(null);
  const [resultSource, setResultSource] = useState<ResultSource>(null);

  const [rebuildOpen, setRebuildOpen] = useState(false);
  const [rebuildLoading, setRebuildLoading] = useState(false);
  const [rebuildBrief, setRebuildBrief] = useState<RebuildBrief | null>(null);
  const [rebuildRequested, setRebuildRequested] = useState(false);

  function handleCreativeChange(v: CreativeInputValue) {
    setCreative(v);
    if (v.mode === "seeded" && v.seededAssetId) {
      const asset = getSeededAsset(v.seededAssetId);
      if (asset) {
        setUseCase({ jtbd: asset.jtbd, name: asset.useCaseName, description: asset.useCaseDescription });
      }
    }
  }

  const canRun = consented && creative.concept.trim().length > 0 && useCase.name.trim().length > 0;

  async function runAudit() {
    setStep("loading");
    const seededId = creative.mode === "seeded" ? creative.seededAssetId : null;

    if (demoMode && seededId) {
      await sleep(650);
      const asset = getSeededAsset(seededId);
      if (asset) {
        setResult(asset.cachedResult);
        setResultSource("cached");
        setStep("result");
        return;
      }
    }

    try {
      const res = await fetchWithTimeout(
        "/api/audit",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            useCase: { name: useCase.name, description: useCase.description || useCase.name },
            creative: {
              concept: creative.concept,
              copy: creative.copy,
              imageBase64: creative.imageBase64,
            },
            capabilityContext,
            seededAssetId: seededId ?? undefined,
          }),
        },
        20000,
      );

      if (!res.ok) throw new Error(`audit failed: ${res.status}`);
      const data = (await res.json()) as { result: AuditResult; source: string };
      setResult(data.result);
      setResultSource(data.source === "cached-fallback" ? "cached-fallback" : "live");
      setStep("result");
    } catch {
      if (seededId) {
        const asset = getSeededAsset(seededId);
        if (asset) {
          setResult(asset.cachedResult);
          setResultSource("cached-fallback");
          setStep("result");
          return;
        }
      }
      setStep("error");
    }
  }

  async function handleGenerateRebuild() {
    if (!result) return;
    setRebuildRequested(true);
    setRebuildOpen(true);
    setRebuildLoading(true);
    const seededId = creative.mode === "seeded" ? creative.seededAssetId : null;

    if (demoMode && seededId) {
      await sleep(500);
      const asset = getSeededAsset(seededId);
      if (asset) {
        setRebuildBrief(asset.cachedRebuild);
        setRebuildLoading(false);
        return;
      }
    }

    try {
      const res = await fetchWithTimeout(
        "/api/rebuild",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            useCaseName: useCase.name,
            concept: creative.concept,
            copy: creative.copy,
            highestLeverageChange: result.highestLeverageChange,
            gapDimensionLabel: result.gapDimension?.label ?? "",
            seededAssetId: seededId ?? undefined,
          }),
        },
        20000,
      );
      if (!res.ok) throw new Error(`rebuild failed: ${res.status}`);
      const data = (await res.json()) as { brief: RebuildBrief; source: string };
      setRebuildBrief(data.brief);
    } catch {
      const asset = seededId ? getSeededAsset(seededId) : undefined;
      if (asset) {
        setRebuildBrief(asset.cachedRebuild);
      } else {
        setRebuildBrief({
          before: creative.concept,
          after: "The rebuild engine couldn't respond right now.",
          rationale: "Please try Generate Rebuild again in a moment.",
        });
      }
    } finally {
      setRebuildLoading(false);
    }
  }

  function handleReset() {
    setCreative(defaultCreative());
    setUseCase(defaultUseCase());
    setConsented(false);
    setResult(null);
    setResultSource(null);
    setRebuildBrief(null);
    setRebuildRequested(false);
    setRebuildOpen(false);
    setStep("input");
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header demoMode={demoMode} onDemoModeChange={setDemoMode} />
      <PrivacyBanner />

      <main className="flex-1 mx-auto max-w-4xl w-full px-6 py-10">
        {step === "input" && (
          <div className="space-y-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-2">
                Step 1
              </p>
              <h2 className="font-display text-2xl mb-4">Choose a sample or paste your creative</h2>
              <CreativeInput value={creative} onChange={handleCreativeChange} />
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-2">
                Step 2
              </p>
              <h2 className="font-display text-2xl mb-4">Define the Hark use case</h2>
              <UseCaseInput value={useCase} onChange={setUseCase} locked={creative.mode === "seeded"} />
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-2">
                Step 3
              </p>
              <h2 className="font-display text-2xl mb-4">Run the audit</h2>
              <ConsentGate
                consented={consented}
                onConsentChange={setConsented}
                capabilityContext={capabilityContext}
                onCapabilityContextChange={setCapabilityContext}
                canRun={canRun}
                isRunning={false}
                onRun={runAudit}
              />
            </div>
          </div>
        )}

        {step === "loading" && <LoadingState />}

        {step === "error" && (
          <ErrorState onRetry={runAudit} onBack={() => setStep("input")} />
        )}

        {step === "result" && result && (
          <>
            <ResultScreen
              result={result}
              useCaseName={useCase.name}
              jtbdLabel={JTBD_LABELS[useCase.jtbd]}
              onGenerateRebuild={handleGenerateRebuild}
              rebuildRequested={rebuildRequested}
              onReset={handleReset}
              resultSource={resultSource}
            />
            <RebuildModal
              open={rebuildOpen}
              onOpenChange={setRebuildOpen}
              brief={rebuildBrief}
              loading={rebuildLoading}
            />
          </>
        )}
      </main>

      <footer className="border-t border-border py-6">
        <div className="mx-auto max-w-6xl px-6 text-xs text-muted-2 flex flex-wrap items-center justify-between gap-2">
          <span>OFFLOAD — a Darkroom prototype for Hark</span>
          <span>All outputs are Darkroom analysis, not a Hark-approved claim.</span>
        </div>
      </footer>
    </div>
  );
}
