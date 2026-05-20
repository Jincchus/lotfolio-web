import ReturnRateText from '@/components/ui/ReturnRateText';

interface Props {
  totalValue?: number;
  todayPnl?: number;
  todayPct?: number;
  totalPnl?: number;
  totalPct?: number;
}

export default function AssetSummaryCard({
  totalValue = 12_847_320,
  todayPnl = 324_580,
  todayPct = 2.59,
  totalPnl = 1_842_180,
  totalPct = 16.7,
}: Props) {
  return (
    <div className="lf-card lf-card-lg coral mx-[18px]">
      <div className="flex justify-between items-start">
        <div>
          <div className="lf-label">My Portfolio</div>
          <div className="lf-label-ko mt-0.5" style={{ fontSize: 11, fontWeight: 600, opacity: 0.75 }}>내 포트폴리오</div>
        </div>
        <div
          className="w-11 h-11 rounded-xl border-[2.5px] border-[var(--lf-ink)] bg-white grid place-items-center text-[22px]"
          style={{ boxShadow: 'var(--lf-shadow-press)', transform: 'rotate(6deg)' }}
        >
          🐻
        </div>
      </div>

      <div className="mt-2.5">
        <div className="lf-label text-[10px]" style={{ opacity: 0.85 }}>Total Value · 총 평가금액</div>
        <div className="mono text-white" style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.05, marginTop: 2 }}>
          ₩{totalValue.toLocaleString('ko-KR')}
        </div>
      </div>

      <div className="mt-3 flex gap-2.5">
        {[
          { label: 'TODAY · 오늘', pnl: todayPnl, pct: todayPct },
          { label: 'TOTAL · 전체', pnl: totalPnl, pct: totalPct },
        ].map(({ label, pnl, pct }) => (
          <div
            key={label}
            className="flex-1 rounded-[10px] border-2 border-[var(--lf-ink)] px-2.5 py-2"
            style={{ background: 'rgba(255,255,255,0.92)' }}
          >
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--lf-ink-soft)', letterSpacing: '0.06em' }}>{label}</div>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className={`mono lf-up-text`} style={{ fontSize: 15, fontWeight: 800 }}>
                {pnl >= 0 ? '+' : '−'}₩{Math.abs(pnl).toLocaleString('ko-KR')}
              </span>
              <ReturnRateText value={pct} size="sm" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
