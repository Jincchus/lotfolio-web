import ReturnRateText from '@/components/ui/ReturnRateText';

interface Props {
  returnPct?: number;
  returnKRW?: number;
  investment?: number;
  evaluation?: number;
}

export default function PortfolioHeader({
  returnPct = 16.7,
  returnKRW = 1_842_180,
  investment = 11_005_140,
  evaluation = 12_847_320,
}: Props) {
  return (
    <div
      className="lf-card lf-card-lg mx-[18px]"
      style={{ background: 'linear-gradient(160deg, #FFD256 0%, #FF9D3D 100%)', color: 'var(--lf-ink)' }}
    >
      <div className="flex justify-between items-start">
        <div>
          <div className="text-[13px] font-extrabold tracking-[0.04em]">TOTAL RETURN · 총 수익률</div>
          <div className="mono" style={{ fontSize: 40, fontWeight: 800, lineHeight: 1, marginTop: 4, color: 'var(--lf-up)' }}>
            +{returnPct.toFixed(1)}%
          </div>
          <div className="mono text-[14px] font-bold mt-1">+₩{returnKRW.toLocaleString('ko-KR')}</div>
        </div>
        <div
          className="w-14 h-14 rounded-full border-[2.5px] border-[var(--lf-ink)] bg-white grid place-items-center text-[28px]"
          style={{ boxShadow: 'var(--lf-shadow-press)', transform: 'rotate(-6deg)' }}
        >
          🚀
        </div>
      </div>
      <div className="mt-3 flex gap-2 pt-3 border-t-[2px] border-dashed border-[rgba(26,20,16,0.25)]">
        <div className="flex-1">
          <div className="text-[10.5px] font-semibold opacity-75">투자원금</div>
          <div className="mono text-[14px] font-bold">₩{investment.toLocaleString('ko-KR')}</div>
        </div>
        <div className="flex-1">
          <div className="text-[10.5px] font-semibold opacity-75">평가금액</div>
          <div className="mono text-[14px] font-bold">₩{evaluation.toLocaleString('ko-KR')}</div>
        </div>
      </div>
    </div>
  );
}
