"use client";

import { QUADRANT_LABELS, quadrant } from "@/lib/scoring";

export function QuadrantChart({
  useCaseScore,
  creativeScore,
  mid = 70,
}: {
  useCaseScore: number;
  creativeScore: number;
  mid?: number;
}) {
  const size = 280;
  const pad = 28;
  const inner = size - pad * 2;

  const x = pad + (creativeScore / 100) * inner;
  const y = pad + (1 - useCaseScore / 100) * inner;
  const midX = pad + (mid / 100) * inner;
  const midY = pad + (1 - mid / 100) * inner;

  const q = quadrant(useCaseScore, creativeScore, mid);

  return (
    <div className="flex flex-col items-center gap-2">
      <svg width={size} height={size} className="overflow-visible">
        <rect x={pad} y={pad} width={inner} height={inner} fill="#161619" stroke="#2a2a30" strokeWidth={1} rx={4} />

        {/* quadrant fills */}
        <rect x={midX} y={pad} width={pad + inner - midX} height={midY - pad} fill="#16a34a" opacity={q === "SCALE" ? 0.16 : 0.04} />
        <rect x={pad} y={pad} width={midX - pad} height={midY - pad} fill="#d97706" opacity={q === "IMPROVE_USE_CASE" ? 0.16 : 0.04} />
        <rect x={midX} y={midY} width={pad + inner - midX} height={pad + inner - midY} fill="#ea580c" opacity={q === "REBUILD_CREATIVE" ? 0.16 : 0.04} />
        <rect x={pad} y={midY} width={midX - pad} height={pad + inner - midY} fill="#dc2626" opacity={q === "KILL" ? 0.16 : 0.04} />

        {/* midlines */}
        <line x1={midX} y1={pad} x2={midX} y2={pad + inner} stroke="#38383f" strokeDasharray="3 3" />
        <line x1={pad} y1={midY} x2={pad + inner} y2={midY} stroke="#38383f" strokeDasharray="3 3" />

        {/* quadrant labels */}
        <text x={pad + inner - 6} y={pad + 14} textAnchor="end" className="fill-muted-2" fontSize={9} letterSpacing={0.5}>
          SCALE
        </text>
        <text x={pad + 6} y={pad + 14} textAnchor="start" className="fill-muted-2" fontSize={9} letterSpacing={0.5}>
          IMPROVE USE CASE
        </text>
        <text x={pad + inner - 6} y={pad + inner - 6} textAnchor="end" className="fill-muted-2" fontSize={9} letterSpacing={0.5}>
          REBUILD CREATIVE
        </text>
        <text x={pad + 6} y={pad + inner - 6} textAnchor="start" className="fill-muted-2" fontSize={9} letterSpacing={0.5}>
          KILL
        </text>

        {/* point */}
        <circle cx={x} cy={y} r={7} fill="#e0a339" stroke="#0a0a0c" strokeWidth={2} />
        <circle cx={x} cy={y} r={12} fill="none" stroke="#e0a339" strokeWidth={1} opacity={0.5} />

        {/* axis labels */}
        <text x={pad + inner / 2} y={size - 4} textAnchor="middle" className="fill-muted-2" fontSize={10}>
          Creative Score →
        </text>
        <text
          x={-(pad + inner / 2)}
          y={12}
          textAnchor="middle"
          className="fill-muted-2"
          fontSize={10}
          transform="rotate(-90)"
        >
          Use-Case Opportunity →
        </text>
      </svg>
      <p className="text-sm font-semibold" style={{ color: "#e0a339" }}>
        {QUADRANT_LABELS[q]}
      </p>
    </div>
  );
}
