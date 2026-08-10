"use client";

import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ErrorState({ onRetry, onBack }: { onRetry: () => void; onBack: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
      <AlertCircle className="h-8 w-8 text-rethink" />
      <div>
        <p className="text-sm font-medium">The audit engine couldn&apos;t produce a result.</p>
        <p className="text-xs text-muted-2 mt-1">This can happen under load. Try again in a moment.</p>
      </div>
      <div className="flex gap-2">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onRetry}>Try again</Button>
      </div>
    </div>
  );
}
