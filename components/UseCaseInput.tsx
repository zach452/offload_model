"use client";

import { JTBD_OPTIONS } from "@/lib/constants";
import type { JtbdCategory } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

export type UseCaseInputValue = {
  jtbd: JtbdCategory;
  name: string;
  description: string;
};

export function UseCaseInput({
  value,
  onChange,
  locked,
}: {
  value: UseCaseInputValue;
  onChange: (v: UseCaseInputValue) => void;
  locked: boolean;
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {JTBD_OPTIONS.map((opt) => {
          const selected = value.jtbd === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              disabled={locked}
              onClick={() => onChange({ ...value, jtbd: opt.value })}
              className="text-left disabled:cursor-not-allowed"
            >
              <Card
                className={cn(
                  "p-4 h-full transition-all",
                  !locked && "hover:border-accent/50 cursor-pointer",
                  selected && "border-accent ring-1 ring-accent bg-surface-2",
                  locked && !selected && "opacity-40",
                )}
              >
                <p className="text-sm font-semibold">{opt.label}</p>
                <p className="mt-1 text-xs text-muted">{opt.hint}</p>
              </Card>
            </button>
          );
        })}
      </div>

      <Card className="p-4 space-y-3">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted uppercase tracking-wide">
            Use case name
          </label>
          <input
            type="text"
            value={value.name}
            disabled={locked}
            onChange={(e) => onChange({ ...value, name: e.target.value })}
            placeholder="e.g. Cancel unused subscriptions"
            className="w-full bg-surface-2 border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent placeholder:text-muted-2 disabled:opacity-60 disabled:cursor-not-allowed"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted uppercase tracking-wide">
            Description (optional)
          </label>
          <textarea
            value={value.description}
            disabled={locked}
            onChange={(e) => onChange({ ...value, description: e.target.value })}
            placeholder="What job is Hark doing for the user, step by step?"
            rows={2}
            className="w-full bg-surface-2 border border-border rounded-md px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent placeholder:text-muted-2 disabled:opacity-60 disabled:cursor-not-allowed"
          />
        </div>
        {locked && (
          <p className="text-xs text-muted-2 italic">
            Auto-filled from the selected sample. Paste your own creative above to edit.
          </p>
        )}
      </Card>
    </div>
  );
}
