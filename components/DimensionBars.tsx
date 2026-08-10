"use client";

import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

export type DimensionRow = {
  key: string;
  label: string;
  value: number;
  isGap?: boolean;
};

export function DimensionBars({ title, rows }: { title: string; rows: DimensionRow[] }) {
  return (
    <div className="space-y-2.5">
      <p className="text-xs uppercase tracking-[0.15em] text-muted-2 font-semibold">{title}</p>
      <div className="space-y-2">
        {rows.map((row) => (
          <div key={row.key} className="flex items-center gap-3 text-sm">
            <span className="w-[9.5rem] shrink-0 text-xs leading-tight text-muted">{row.label}</span>
            <div className="flex-1 flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className={cn(
                    "h-2.5 flex-1 rounded-sm",
                    i <= row.value
                      ? row.isGap
                        ? "bg-rethink"
                        : "bg-accent"
                      : "bg-surface-3",
                  )}
                />
              ))}
            </div>
            <span
              className={cn(
                "w-4 shrink-0 text-right tabular-nums font-semibold",
                row.isGap && "text-rethink",
              )}
            >
              {row.value}
            </span>
            {row.isGap && (
              <span className="flex items-center gap-1 text-xs text-rethink font-medium shrink-0">
                <AlertTriangle className="h-3 w-3" />
                GAP
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
