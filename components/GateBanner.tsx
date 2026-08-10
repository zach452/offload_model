import { ShieldAlert } from "lucide-react";
import { GATE_LABELS } from "@/lib/scoring";
import type { GateKey } from "@/lib/types";

export function GateBanner({ fired, cappedByGate }: { fired: GateKey[]; cappedByGate: boolean }) {
  if (fired.length === 0) return null;

  return (
    <div className="rounded-lg border border-rethink/40 bg-rethink/10 px-4 py-3 flex gap-3">
      <ShieldAlert className="h-5 w-5 text-rethink shrink-0 mt-0.5" />
      <div className="space-y-1.5">
        <p className="text-sm font-semibold text-rethink">
          {cappedByGate
            ? "Hard gate triggered — this asset is capped at ITERATE and cannot earn SCALE."
            : "Hard gate triggered — this asset cannot earn SCALE regardless of score."}
        </p>
        <ul className="space-y-1">
          {fired.map((key) => (
            <li key={key} className="text-xs text-muted flex flex-wrap gap-x-1.5 gap-y-0.5">
              <span className="text-rethink font-mono shrink-0 break-all">{key}</span>
              <span>— {GATE_LABELS[key]}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
