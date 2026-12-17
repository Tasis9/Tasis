type Props = {
  points: number[];
  label?: string;
  color?: string;
};

export default function TrendChart({
  points,
  label = 'Growth over eight weeks',
  color = '#10b981',
}: Props) {
  const w = 520;
  const h = 160;
  const pad = 8;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;

  const coords = points.map((p, i) => {
    const x = pad + (i / (points.length - 1)) * (w - pad * 2);
    const y = h - pad - ((p - min) / range) * (h - pad * 2);
    return [x, y] as const;
  });

  const line = coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`).join(' ');
  const area = `${line} L${coords[coords.length - 1][0]} ${h - pad} L${coords[0][0]} ${h - pad} Z`;

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="mt-3 w-full text-slate-300 dark:text-slate-700"
        role="img"
      >
        <line
          x1={pad}
          y1={h - pad}
          x2={w - pad}
          y2={h - pad}
          stroke="currentColor"
          strokeWidth="1"
        />
        <path d={area} fill={color} opacity="0.12" />
        <path
          d={line}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {coords.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3.5" fill={color} />
        ))}
      </svg>
    </div>
  );
}
