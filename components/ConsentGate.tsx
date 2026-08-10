"use client";

import { useState } from "react";
import { ChevronDown, Loader2, Sparkles } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ConsentGate({
  consented,
  onConsentChange,
  capabilityContext,
  onCapabilityContextChange,
  canRun,
  isRunning,
  onRun,
}: {
  consented: boolean;
  onConsentChange: (v: boolean) => void;
  capabilityContext: string;
  onCapabilityContextChange: (v: string) => void;
  canRun: boolean;
  isRunning: boolean;
  onRun: () => void;
}) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() => setShowAdvanced((s) => !s)}
        className="flex items-center gap-1.5 text-xs text-muted-2 hover:text-muted transition-colors"
      >
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", showAdvanced && "rotate-180")} />
        Capability context (advanced)
      </button>
      {showAdvanced && (
        <textarea
          value={capabilityContext}
          onChange={(e) => onCapabilityContextChange(e.target.value)}
          rows={4}
          className="w-full bg-surface-2 border border-border rounded-md px-3 py-2 text-xs font-mono resize-none focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent"
        />
      )}

      <label className="flex items-start gap-3 cursor-pointer select-none">
        <Checkbox
          checked={consented}
          onCheckedChange={(v) => onConsentChange(v === true)}
          className="mt-0.5"
        />
        <span className="text-sm text-muted">
          I confirm I have permission to analyze this material and it contains no consumer PII or
          sensitive information.
        </span>
      </label>

      <Button size="lg" disabled={!canRun || isRunning} onClick={onRun} className="w-full sm:w-auto">
        {isRunning ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Running OFFLOAD Audit…
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            Run OFFLOAD Audit
          </>
        )}
      </Button>
    </div>
  );
}
