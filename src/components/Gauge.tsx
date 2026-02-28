import { cn } from "@/lib/utils";

function polarToCartesian(cx: number, cy: number, r: number, angle: number) {
  const rad = ((angle - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
}

export function Gauge({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  const v = Math.max(0, Math.min(100, value));

  const cx = 120;
  const cy = 120;
  const r = 84;

  const start = 225;
  const end = -45;

  const angle = start + ((end - start) * v) / 100;
  const needle = polarToCartesian(cx, cy, r - 6, angle);

  const segments = [
    { from: 225, to: 165, color: "#22c55e" },
    { from: 165, to: 120, color: "#84cc16" },
    { from: 120, to: 75, color: "#f59e0b" },
    { from: 75, to: 15, color: "#f97316" },
    { from: 15, to: -45, color: "#ef4444" },
  ];

  return (
    <div className={cn("relative", className)}>
      <svg viewBox="0 0 240 160" className="h-full w-full">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {segments.map((s) => (
          <path
            key={`${s.from}-${s.to}`}
            d={arcPath(cx, cy, r, s.from, s.to)}
            stroke={s.color}
            strokeWidth={12}
            strokeLinecap="round"
            fill="none"
            opacity={0.9}
            filter="url(#glow)"
          />
        ))}

        <path
          d={arcPath(cx, cy, r, start, end)}
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={18}
          fill="none"
        />

        <line
          x1={cx}
          y1={cy}
          x2={needle.x}
          y2={needle.y}
          stroke="#e5e7eb"
          strokeWidth={2}
          opacity={0.9}
        />
        <circle cx={cx} cy={cy} r={5} fill="#e5e7eb" opacity={0.9} />
      </svg>

      <div className="pointer-events-none absolute inset-0 flex items-end justify-center pb-2">
        <div className="text-center">
          <div className="text-[11px] uppercase tracking-widest text-zinc-400">
            Threat Index
          </div>
          <div className="text-3xl font-extrabold tracking-tight text-zinc-100">
            {Math.round(v)}
          </div>
        </div>
      </div>
    </div>
  );
}
