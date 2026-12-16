import type { DayCount } from '../lib/stats';

export function BarChart({ data }: { data: DayCount[] }) {
  const max = Math.max(1, ...data.map((d) => d.count));
  const w = 40;
  const gap = 12;
  const h = 140;
  const width = data.length * (w + gap) - gap;

  return (
    <svg
      role="img"
      aria-label="近 7 天每日完成数"
      viewBox={`0 0 ${width} ${h + 36}`}
      className="bar-chart"
    >
      {data.map((d, i) => {
        const bh = (d.count / max) * h;
        const x = i * (w + gap);
        return (
          <g key={d.date}>
            <title>{`${d.date}：${d.count}`}</title>
            <rect x={x} y={h - bh} width={w} height={Math.max(bh, 2)} rx={4} />
            <text x={x + w / 2} y={h - bh - 6} textAnchor="middle" className="value">
              {d.count}
            </text>
            <text x={x + w / 2} y={h + 22} textAnchor="middle" className="label">
              {d.date.slice(5)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
