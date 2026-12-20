import { useState } from 'react';
import type { AnalyticsPoint } from '@/types';

const W = 600;
const H = 200;
const PAD = 12;

export function LineChart({ data, color = '#4f46e5', height = 200 }: { data: AnalyticsPoint[]; color?: string; height?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.value)) * 1.1 || 1;
  const min = 0;
  const stepX = (W - PAD * 2) / Math.max(1, data.length - 1);
  const points = data.map((d, i) => ({
    x: PAD + i * stepX,
    y: H - PAD - ((d.value - min) / (max - min)) * (H - PAD * 2),
    ...d,
  }));
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const area = `${line} L ${points[points.length - 1]?.x ?? 0} ${H} L ${points[0]?.x ?? 0} ${H} Z`;
  const gradientId = `grad-${color.replace('#', '')}`;

  return (
    <div className="w-full" style={{ height }}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1={PAD} x2={W - PAD} y1={H * f} y2={H * f} stroke="currentColor" className="text-slate-100 dark:text-slate-800" strokeWidth="1" strokeDasharray="4 4" />
        ))}
        <path d={area} fill={`url(#${gradientId})`} />
        <path d={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        {points.map((p, i) => (
          <g key={i}>
            <circle
              cx={p.x} cy={p.y} r={hover === i ? 6 : 3.5}
              fill="white" stroke={color} strokeWidth="2.5" vectorEffect="non-scaling-stroke"
              onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
              style={{ cursor: 'pointer' }}
            />
            {hover === i && (
              <g>
                <rect x={Math.min(Math.max(p.x - 42, 0), W - 84)} y={Math.max(p.y - 38, 0)} width="84" height="26" rx="6" fill="#0f172a" />
                <text x={Math.min(Math.max(p.x, 42), W - 42)} y={Math.max(p.y - 21, 17)} fill="white" fontSize="11" textAnchor="middle" fontWeight="600">
                  {p.label}: {p.value.toLocaleString()}
                </text>
              </g>
            )}
          </g>
        ))}
      </svg>
      <div className="mt-1 flex justify-between px-1 text-[11px] text-slate-400">
        {data.map((d, i) => <span key={i} className="flex-1 text-center first:text-left last:text-right">{d.label}</span>)}
      </div>
    </div>
  );
}

export function BarChart({ data, color = '#6366f1', height = 200 }: { data: AnalyticsPoint[]; color?: string; height?: number }) {
  const max = Math.max(...data.map((d) => d.value)) * 1.15 || 1;
  return (
    <div className="flex w-full items-end gap-2" style={{ height }}>
      {data.map((d, i) => (
        <div key={i} className="group flex flex-1 flex-col items-center gap-2">
          <div className="relative flex w-full flex-1 items-end justify-center">
            <span className="pointer-events-none absolute -top-6 rounded-md bg-slate-900 px-2 py-1 text-[10px] font-medium text-white opacity-0 transition group-hover:opacity-100 dark:bg-slate-700">
              {d.value.toLocaleString()}
            </span>
            <div
              className="w-full max-w-10 rounded-t-md transition-all duration-500 group-hover:opacity-80"
              style={{ height: `${(d.value / max) * 100}%`, backgroundColor: color }}
            />
          </div>
          <span className="text-[11px] text-slate-400">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

export function DonutChart({ data, size = 160 }: { data: Array<{ name: string; value: number; color: string }>; size?: number }) {
  const total = data.reduce((acc, d) => acc + d.value, 0) || 1;
  let offset = 0;
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="flex items-center gap-6">
      <svg viewBox="0 0 100 100" style={{ width: size, height: size }} className="shrink-0 -rotate-90">
        {data.map((d, i) => {
          const length = (d.value / total) * circumference;
          const el = (
            <circle
              key={i} cx="50" cy="50" r={radius} fill="none" stroke={d.color} strokeWidth="14"
              strokeDasharray={`${length} ${circumference - length}`} strokeDashoffset={-offset}
              className="transition-all duration-500"
            />
          );
          offset += length;
          return el;
        })}
        <circle cx="50" cy="50" r="30" fill="white" className="dark:fill-slate-900" />
      </svg>
      <div className="flex flex-col gap-2.5">
        {data.map((d) => (
          <div key={d.name} className="flex items-center gap-2 text-xs">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: d.color }} />
            <span className="text-slate-600 dark:text-slate-300">{d.name}</span>
            <span className="ml-auto font-semibold text-slate-900 dark:text-white">{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
