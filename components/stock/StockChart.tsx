'use client';
import { useState } from 'react';

const CHART_DATA = (() => {
  const pts: number[] = [];
  let v = 70000;
  for (let i = 0; i < 60; i++) {
    v += Math.sin(i * 0.4) * 800 + (Math.random() - 0.4) * 600;
    pts.push(Math.max(65000, Math.min(82000, v)));
  }
  pts[pts.length - 1] = 78500;
  return pts;
})();

const PERIODS = ['1일', '1주', '1월', '3월', '1년'] as const;

export default function StockChart() {
  const [period, setPeriod] = useState<(typeof PERIODS)[number]>('1월');
  const W = 320, H = 140;
  const min = Math.min(...CHART_DATA), max = Math.max(...CHART_DATA);
  const range = max - min || 1;
  const stepX = W / (CHART_DATA.length - 1);
  const pts = CHART_DATA.map((v, i) => [i * stepX, H - ((v - min) / range) * H] as [number, number]);
  const linePoints = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const areaPoints = `0,${H} ${linePoints} ${W},${H}`;

  return (
    <div
      className="bg-[var(--lf-paper)] border-[2.5px] border-[var(--lf-ink)] rounded-[var(--lf-radius-lg)] overflow-hidden relative"
      style={{ boxShadow: 'var(--lf-shadow)' }}
    >
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ width: '100%', height: 140, display: 'block' }}>
        <defs>
          <linearGradient id="lfChartGrad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--lf-up)" stopOpacity="0.35" />
            <stop offset="1" stopColor="var(--lf-up)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((p) => (
          <line key={p} x1="0" x2={W} y1={H * p} y2={H * p} stroke="var(--color-warm-200)" strokeWidth="1" strokeDasharray="3 3" />
        ))}
        <polygon points={areaPoints} fill="url(#lfChartGrad)" />
        <polyline points={linePoints} fill="none" stroke="var(--lf-up)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
      <div className="flex gap-1.5 justify-between p-2">
        {PERIODS.map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className="flex-1 h-[30px] border-2 border-[var(--lf-ink)] rounded-lg font-bold text-[12px] cursor-pointer"
            style={{
              background: period === p ? 'var(--lf-ink)' : 'transparent',
              color: period === p ? 'var(--lf-bg)' : 'var(--lf-ink)',
            }}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
