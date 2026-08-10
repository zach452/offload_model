"use client";

import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

export function Header({
  demoMode,
  onDemoModeChange,
}: {
  demoMode: boolean;
  onDemoModeChange: (value: boolean) => void;
}) {
  return (
    <header className="border-b border-border bg-canvas/80 backdrop-blur sticky top-0 z-30">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <div className="flex items-baseline gap-3">
          <span className="font-display text-2xl tracking-tight">
            OFFLOAD
          </span>
          <span className="hidden sm:inline text-xs uppercase tracking-[0.2em] text-muted-2">
            a Darkroom decision system
          </span>
        </div>
        <div className="flex items-center gap-3">
          <label htmlFor="demo-mode" className="flex items-center gap-2 cursor-pointer select-none">
            <span
              className={cn(
                "text-xs font-medium uppercase tracking-wide",
                demoMode ? "text-accent" : "text-muted-2",
              )}
            >
              Demo Mode
            </span>
            <Switch id="demo-mode" checked={demoMode} onCheckedChange={onDemoModeChange} />
          </label>
        </div>
      </div>
    </header>
  );
}
