import Link from 'next/link';
import { fmtKRW, fmtUSD } from '@/lib/format';

interface Trade {
  name: string;
  symbol: string;
  market: string;
  side: 'BUY' | 'SELL';
  price: number;
  qty: number;
  time: string;
  currency: 'KRW' | 'USD';
}

const MOCK_TRADES: Trade[] = [
  { name: '삼성전자', symbol: '005930', market: 'KR', side: 'BUY',  price: 78200,  qty: 5,  time: '14:23', currency: 'KRW' },
  { name: 'NVIDIA',   symbol: 'NVDA',   market: 'US', side: 'SELL', price: 482.10, qty: 2,  time: '11:08', currency: 'USD' },
  { name: '카카오',   symbol: '035720', market: 'KR', side: 'BUY',  price: 46100,  qty: 10, time: '어제',   currency: 'KRW' },
];

export default function RecentTradesSection() {
  return (
    <div className="mt-[18px] pb-4">
      <div className="flex items-baseline justify-between px-[18px] py-[6px]">
        <div className="font-extrabold text-[16px] tracking-tight">
          Recent Trades
          <span className="ml-1.5 text-[11.5px] font-medium text-[var(--lf-ink-soft)]">최근 체결</span>
        </div>
        <span className="text-[12px] font-semibold text-[var(--lf-ink-soft)]">전체 ›</span>
      </div>
      <div className="lf-stack px-[18px]">
        {MOCK_TRADES.map((t, i) => (
          <Link
            key={i}
            href={`/stocks/${t.market}/${t.symbol}`}
            className="flex items-center gap-3 bg-[var(--lf-paper)] border-[2.5px] border-[var(--lf-ink)] rounded-[var(--lf-radius)] shadow-[var(--lf-shadow-press)] p-[10px_14px] no-underline"
          >
            <div
              className="w-11 h-11 rounded-[10px] border-2 border-[var(--lf-ink)] text-white grid place-items-center text-[11px] font-extrabold shrink-0"
              style={{ background: t.side === 'BUY' ? 'var(--lf-up)' : 'var(--lf-down)' }}
            >
              {t.side === 'BUY' ? '매수' : '매도'}
            </div>
            <div className="flex-1">
              <div className="font-extrabold text-[14px]">{t.name}</div>
              <div className="text-[11px] text-[var(--lf-ink-soft)] font-medium">
                <span className="mono">
                  {t.currency === 'USD' ? fmtUSD(t.price) : fmtKRW(t.price)}
                </span>{' '}
                × {t.qty}주 · {t.time}
              </div>
            </div>
            <div className="text-lg font-extrabold text-[var(--lf-ink-soft)]">›</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
