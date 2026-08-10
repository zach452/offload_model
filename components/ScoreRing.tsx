"use client";

export function ScoreRing({
  label,
  score,
  sublabel,
  color,
  size = 168,
}: {
  label: string;
  score: number;
  sublabel: string;
  color: string;
  size?: number;
}) {
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - score / 100);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#2a2a30"
            strokeWidth={stroke}
            fill="none"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1)" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-5xl font-semibold tabular-nums">{score}</span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.15em] text-muted-2">{label}</p>
        <p
          className="text-sm font-bold uppercase tracking-wide mt-0.5"
          style={{ color }}
        >
          {sublabel}
        </p>
      </div>
    </div>
  );
}
