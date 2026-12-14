// Gráficos SVG sin dependencias, renderizados en el servidor.

type Props = { values: number[]; height?: number; strokeClass?: string; fillId: string; from: string; to?: string; showGrid?: boolean };

function path(values: number[], w: number, h: number, pad = 4) {
  const max = Math.max(1, ...values);
  const step = values.length > 1 ? w / (values.length - 1) : w;
  const pts = values.map((v, i) => [i * step, h - pad - (v / max) * (h - pad * 2)] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  return { line, area: `${line} L${w},${h} L0,${h} Z`, pts };
}

export function AreaChart({ values, height = 180, strokeClass = "stroke-brand-500", fillId, from, to = "white", showGrid = true }: Props) {
  const w = 600;
  const { line, area, pts } = path(values, w, height);
  const last = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none" className="block h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={from} stopOpacity="0.28" />
          <stop offset="1" stopColor={to} stopOpacity="0" />
        </linearGradient>
      </defs>
      {showGrid && [0.25, 0.5, 0.75].map((f) => <line key={f} x1="0" x2={w} y1={height * f} y2={height * f} className="stroke-[#ebeef1]" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />)}
      <line x1="0" x2={w} y1={height - 0.5} y2={height - 0.5} className="stroke-[#e3e8ee]" vectorEffect="non-scaling-stroke" />
      <path d={area} fill={`url(#${fillId})`} />
      <path d={line} fill="none" className={strokeClass} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      {last && <circle cx={last[0]} cy={last[1]} r="3.5" className={`fill-white ${strokeClass}`} strokeWidth="2" vectorEffect="non-scaling-stroke" />}
    </svg>
  );
}

/** Variación porcentual entre la segunda y la primera mitad del periodo. null si no hay base. */
export function periodChange(values: number[]): number | null {
  const half = Math.floor(values.length / 2);
  const before = values.slice(0, half).reduce((a, b) => a + b, 0);
  const after = values.slice(half).reduce((a, b) => a + b, 0);
  if (before === 0) return null;
  return Math.round(((after - before) / before) * 1000) / 10;
}

export function Change({ value }: { value: number | null }) {
  if (value === null) return <span className="text-xs font-medium text-[#687385]">–</span>;
  const up = value >= 0;
  return (
    <span className={`rounded px-1 py-px text-xs font-medium ${up ? "bg-[#d7f7c2] text-[#05690d]" : "bg-[#ffe7f2] text-[#b3093c]"}`}>
      {up ? "+" : ""}{value.toLocaleString("es-ES")} %
    </span>
  );
}
