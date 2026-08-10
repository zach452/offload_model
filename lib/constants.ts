import type { JtbdCategory } from "./types";

export const JTBD_OPTIONS: { value: JtbdCategory; label: string; hint: string }[] = [
  {
    value: "travel_coordination",
    label: "Travel / Coordination",
    hint: "Multi-step planning across providers and preferences",
  },
  {
    value: "shopping_subscription_return",
    label: "Shopping / Subscription / Return",
    hint: "Find, compare, cancel, or return on the user's behalf",
  },
  {
    value: "life_project_administration",
    label: "Life Project / Administration",
    hint: "Paperwork, renewals, scheduling, and multi-step admin",
  },
  {
    value: "research_action",
    label: "Research → Action",
    hint: "Investigate, synthesize, then complete a concrete next step",
  },
];

export const JTBD_LABELS: Record<JtbdCategory, string> = Object.fromEntries(
  JTBD_OPTIONS.map((o) => [o.value, o.label]),
) as Record<JtbdCategory, string>;

export const DEFAULT_CAPABILITY_CONTEXT = `Hark can: connect to accounts and inboxes with explicit permission; search and compare what it finds against user-stated criteria; present findings for review before acting; complete an approved action after explicit per-item confirmation.
Hark cannot: take irreversible or consequential actions without a visible approval step; access accounts it has not been connected to; make purchases, cancellations, or sends without explicit user consent for that specific action.`;
