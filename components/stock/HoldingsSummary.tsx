interface Props {
  avgPrice?: number;
  qty?: number;
  evaluation?: number;
  returnPct?: number;
  lotCount?: number;
}

export default function HoldingsSummary({
  avgPrice = 71200,
  qty = 18,
  evaluation = 1_413_000,
  returnPct = 10.25,
  lotCount = 3,
}: Props) {
  return (
    <div className="lf-card lf-card-lg mint">
      <div className="flex justify-between items-start">
        <div className="lf-label text-[11px]">My Position · 보유 현황</div>
        <span className="text-[10.5px] font-extrabold px-2 py-0.5 rounded-md bg-white text-[var(--lf-ink)] border-2 border-[var(--lf-ink)]">
          Lot {lotCount}개 ▼
        </span>
      </div>
      <div className="mt-2.5 grid grid-cols-2 gap-2">
        {[
          { label: '평균매수가', value: `₩${avgPrice.toLocaleString('ko-KR')}` },
          { label: '보유수량',   value: `${qty}주` },
          { label: '평가금액',   value: `₩${evaluation.toLocaleString('ko-KR')}` },
          { label: '수익률',     value: `+${returnPct.toFixed(2)}%`, isReturn: true },
        ].map(({ label, value, isReturn }) => (
          <div
            key={label}
            className="rounded-[10px] border-2 border-[var(--lf-ink)] px-2.5 py-2"
            style={{ background: 'rgba(255,255,255,0.92)' }}
          >
            <div className="text-[10px] font-semibold" style={{ color: 'var(--lf-ink-soft)' }}>{label}</div>
            <div className={`mono text-[14px] font-extrabold mt-px ${isReturn ? 'lf-up-text' : ''}`}>{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
