import Link from 'next/link';

interface Props {
  count?: number;
  buyCount?: number;
  sellCount?: number;
}

export default function PendingOrdersBanner({ count = 0, buyCount = 0, sellCount = 0 }: Props) {
  if (count === 0) return null;
  return (
    <div className="mx-[18px] mt-3">
      <Link href="/orders/pending" className="lf-banner flex items-center gap-2.5 no-underline">
        <div
          className="w-8 h-8 rounded-lg border-2 border-[var(--lf-ink)] bg-[var(--lf-paper)] grid place-items-center text-base shrink-0"
        >
          ⏱️
        </div>
        <div className="flex-1">
          <div className="text-[13px] font-extrabold">미체결 주문 {count}건</div>
          <div className="text-[11px] font-medium text-[var(--lf-ink-soft)]">
            지정가 매수 {buyCount} · 매도 {sellCount}
          </div>
        </div>
        <div className="text-lg font-extrabold">›</div>
      </Link>
    </div>
  );
}
