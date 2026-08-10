# OFFLOAD

OFFLOAD is a Darkroom decision system built for a chemistry session with Hark (maker of the agentic AI product **Handoff**). It scores two things about a piece of marketing creative:

1. **Use-Case Opportunity** — is the job Hark is being shown doing actually worth showing?
2. **Creative OFFLOAD Score** — does the creative actually communicate that job, or just gesture at it?

It then applies hard gates, plots the asset on a Use-Case × Creative 2×2, and recommends what to do next: **Scale**, **Iterate**, **Rebuild**, or **Rethink**.

This is a pitch prototype. It proves the system, not a production integration — there is no auth, no database, and no connection to real Hark infrastructure. All seeded creative is synthetic.

## The two-engine math

The rubric and all arithmetic live in application code (`lib/scoring.ts`), not in the model. Claude only returns 1–5 ratings per dimension plus qualitative diagnosis; the server recomputes every weighted total deterministically from those ratings. A single model response can never silently change the scoring logic.

```
score = Σ (rating[1–5] / 5 × weight) × 100
```

**Engine A — Use-Case Opportunity** (`USE_CASE_WEIGHTS`): Mental Load Removed (20%), Frequency (15%), Completion Value (15%), Agentic Advantage (15%), Demonstrability (10%), Trust Viability (10%), Execution Reliability (10%), Personalization Potential (5%).

**Engine B — OFFLOAD Creative Score** (`OFFLOAD_WEIGHTS`): Occasion Clarity (15%), Friction Made Visible (15%), Full-Action Proof (20%), Legibility (10%), Outcome Returned (15%), Assurance + Agency (15%), Differentiated Hark-ness (10%).

Both weight sets are asserted to sum to 1.0 in `lib/scoring.test.ts` (`npm test`).

**Decision bands** apply to the Creative OFFLOAD Score:

| Range | Decision | Color |
|---|---|---|
| 85–100 | SCALE | green |
| 70–84 | ITERATE | amber |
| 55–69 | REBUILD | orange |
| < 55 | RETHINK | red |

**Hard gates** (`checkGates` in `lib/scoring.ts`) cap the decision at ITERATE regardless of score — an asset can never earn SCALE if any of these fire:

- `no_clear_job` — Occasion Clarity ≤ 2
- `no_meaningful_action` — Full-Action Proof ≤ 2
- `unsupported_capability_claim` — the creative claims a Hark capability not supported by the supplied capability context
- `consequential_action_without_control` — Assurance + Agency ≤ 2
- `indistinguishable_from_generic_chatbot` — Differentiated Hark-ness ≤ 2

**The Use Case × Creative 2×2** (`quadrant()`) buckets the asset into SCALE / IMPROVE_USE_CASE / REBUILD_CREATIVE / KILL against a midline (default 70) — independent of the band/gate decision above, since strategic fit and creative execution are genuinely separate questions.

## Live Claude scoring

`POST /api/audit` calls `claude-sonnet-5` with a fixed system prompt (`lib/system-prompt.ts`) and Anthropic's structured-outputs feature (`output_config.format`) so the model returns a JSON object matching a strict schema. The server:

1. Zod-validates every field (`lib/schemas.ts`) — malformed output triggers one retry.
2. Converts Claude's 1–5 ratings into the app's internal shape (`claudeResponseToRaw`).
3. Recomputes both weighted totals, checks gates, and derives the final decision itself (`buildAuditResult` in `lib/audit.ts`) — the model's own arithmetic, if it produced any, is discarded.

`POST /api/rebuild` follows the same pattern for the "Generate Rebuild" creative-brief rewrite.

## Demo mode + graceful fallback

A pitch should never depend on a network request succeeding. Four seeded, synthetic assets ship with pre-computed cached results (`lib/seed-data.ts`) — computed by running the *same* scoring functions the live path uses, so cached and live results are structurally identical:

- **Demo Mode on** (default) + a seeded asset selected → the cached result renders instantly, with no network call at all.
- **Demo Mode off**, or any pasted/custom creative → hits the live API.
- **If a live call fails or times out** (20s client-side timeout) and the asset is one of the four seeded ones, the app **silently** falls back to that asset's cached result — same UI, same layout, no visible error. The audience cannot tell a live call failed.
- **Custom creative with no cached fallback available** gets a graceful retry screen instead of a blank page if the live call fails.

The seeded centerpiece ("Cancel My Dead Subscriptions") is tuned to land Use-Case High (~87) / Creative ITERATE (~76), with Assurance + Agency as the flagged gap — clicking **Generate Rebuild** produces the rehearsed before → after brief.

## Running locally

```bash
npm install
cp .env.local.example .env.local   # then fill in ANTHROPIC_API_KEY
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). With Demo Mode on (the default), you can click through the full flow — including Generate Rebuild — for any of the four seeded assets without an API key. A key is only required to test the live `/api/audit` / `/api/rebuild` paths (Demo Mode off, or pasting your own creative).

```bash
npm test            # weight-sum + scoring/gate/quadrant tests (vitest)
npm run build        # production build + typecheck
```

## Environment variables & secrets

- `ANTHROPIC_API_KEY` is read server-side only (`lib/anthropic.ts`) and is never sent to the client or logged.
- No request or response bodies are logged.
- No database, no localStorage — all session state is client-side React state and clears on refresh.
- When deploying to Vercel, set `ANTHROPIC_API_KEY` as an encrypted environment variable (Project Settings → Environment Variables, or `vercel env add ANTHROPIC_API_KEY`). Never commit it — `.env*.local` is gitignored.

## Synthetic creative only

Every seeded asset in this repository is invented for this prototype. None of it is real Hark customer data, a real Hark campaign, or a real measured result. All AI-generated output is labeled in the UI as Darkroom analysis, not a Hark-approved claim.

## Tech stack

Next.js 14 (App Router, TypeScript, strict) · Tailwind CSS + Radix primitives · `@anthropic-ai/sdk` · Zod · custom SVG for the score rings / dimension bars / 2×2 (no charting library needed) · Vitest for the scoring-engine tests.
