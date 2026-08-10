"use client";

import { ArrowRight, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { RebuildBrief } from "@/lib/types";

export function RebuildModal({
  open,
  onOpenChange,
  brief,
  loading,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  brief: RebuildBrief | null;
  loading: boolean;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Generate Rebuild</DialogTitle>
          <DialogDescription>
            Darkroom analysis — a rewritten creative brief targeting the highest-leverage weakness.
            Not a Hark-approved claim.
          </DialogDescription>
        </DialogHeader>

        {loading || !brief ? (
          <div className="flex flex-col items-center justify-center gap-3 py-12 text-muted">
            <Loader2 className="h-6 w-6 animate-spin text-accent" />
            <p className="text-sm">Drafting the rebuild…</p>
          </div>
        ) : (
          <div className="space-y-5 py-2">
            <div className="grid sm:grid-cols-2 gap-4 items-stretch">
              <div className="rounded-lg border border-border bg-surface-2 p-4 space-y-1.5">
                <p className="text-xs uppercase tracking-wide text-muted-2 font-semibold">Before</p>
                <p className="text-sm text-muted italic">&ldquo;{brief.before}&rdquo;</p>
              </div>
              <div className="rounded-lg border border-accent/50 bg-accent/10 p-4 space-y-1.5">
                <p className="text-xs uppercase tracking-wide text-accent font-semibold flex items-center gap-1">
                  <ArrowRight className="h-3 w-3" /> After
                </p>
                <p className="text-sm font-medium">&ldquo;{brief.after}&rdquo;</p>
              </div>
            </div>
            <div className="space-y-1.5">
              <p className="text-xs uppercase tracking-wide text-muted-2 font-semibold">Why this works</p>
              <p className="text-sm text-muted leading-relaxed">{brief.rationale}</p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
