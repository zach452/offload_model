import { ShieldCheck } from "lucide-react";

export function PrivacyBanner() {
  return (
    <div className="border-b border-border bg-surface/60">
      <div className="mx-auto max-w-6xl px-6 py-2.5 flex items-start gap-2 text-xs text-muted">
        <ShieldCheck className="h-3.5 w-3.5 mt-0.5 shrink-0 text-accent-dim" />
        <p>
          OFFLOAD analyzes marketing creative only. It does not connect to Hark accounts, operate
          websites, or access Hark customer data.
        </p>
      </div>
    </div>
  );
}
