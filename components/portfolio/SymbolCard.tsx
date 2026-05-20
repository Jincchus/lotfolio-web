import Link from 'next/link';
import ReturnRateText from '@/components/ui/ReturnRateText';
import Badge from '@/components/ui/Badge';
import { fmtKRW, fmtUSD } from '@/lib/format';

interface Holding {
  name: string;
  nameEn: string;
  symbol: string;
  market: 'KR' | 'US';
  avgPrice: number;
  currentPrice: number;
  qty: number;
  lotCount: number;
  currency: 'KRW' | 'USD';
  emoji: string;
  accent: string;
}

export default function SymbolCard({ h }: { h: Holding }) {
  const fmt = h.currency === 'USD' ? fmtUSD : fmtKRW;
  const principal = h.avgPrice * h.qty;
  const value = h.currentPrice * h.qty;
  const profit = value - principal;
  const pct = (profit / principal) * 100;

  return (
    <Link
      href={`/stocks/${h.market}/${h.symbol}`}
      className="lf-card block no-underline relative overflow-hidden"
    >
      {/* corner accent */}
      <div
        className="absolute -top-0.5 -left-0.5 w-14 h-14 grid place-items-center text-[24px]"
        style={{
          background: h.accent,
          borderRight: '2.5px solid var(--lf-ink)',
          borderBottom: '2.5px solid var(--lf-ink)',
          borderRadius: '14px 0 16px 0',
        }}
      >
        {h.emoji}
      </div>

      <div className="flex justify-between items-start pl-[60px]">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="font-extrabold text-[15px]">{h.name}</span>
            <Badge variant={h.market.toLowerCase() as 'kr' | 'us'}>{h.market}</Badge>
          </div>
          <div className="text-[11px] text-[var(--lf-ink-soft)] font-medium mt-0.5">
            {h.nameEn} · {h.symbol}
          </div>
        </div>
        <ReturnRateText value={pct} size="md" />
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          { label: '평균', value: fmt(h.avgPrice) },
          { label: '현재가', value: fmt(h.currentPrice) },
          { label: '평가금액', value: fmt(value) },
        ].map(({ label, value: v }) => (
          <div key={label} className={label === '평가금액' ? 'text-right' : ''}>
            <div className="text-[10px] font-semibold opacity-75">{label}</div>
            <div className="mono text-[12.5px] font-bold mt-px">{v}</div>
          </div>
        ))}
      </div>

      <div className="mt-2.5 pt-2.5 border-t-[1.5px] border-dashed border-[var(--color-warm-200)] flex justify-between items-center">
        <span className="text-[11.5px] font-semibold text-[var(--lf-ink-soft)]">
          📦 Lot {h.lotCount}개 · {h.qty}주 보유
        </span>
        <span
          className="text-[11.5px] font-extrabold"
          style={{ color: pct >= 0 ? 'var(--lf-up)' : 'var(--lf-down)' }}
        >
          {profit >= 0 ? '+' : '−'}₩{Math.abs(profit).toLocaleString('ko-KR')} ›
        </span>
      </div>
    </Link>
  );
}
