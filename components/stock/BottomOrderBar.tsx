'use client';

interface Props {
  onBuy?: () => void;
  onSell?: () => void;
}

export default function BottomOrderBar({ onBuy, onSell }: Props) {
  return (
    <div
      className="sticky bottom-0 z-30 grid grid-cols-2 gap-2.5 px-4 pt-2.5 bg-[var(--lf-bg)] border-t-[2.5px] border-[var(--lf-ink)]"
      style={{ paddingBottom: 'max(14px, env(safe-area-inset-bottom))' }}
    >
      <button className="lf-btn lg up block" onClick={onBuy}>
        매수<span className="text-[11px] opacity-85 ml-1">BUY</span>
      </button>
      <button className="lf-btn lg down block" onClick={onSell}>
        매도<span className="text-[11px] opacity-85 ml-1">SELL</span>
      </button>
    </div>
  );
}
