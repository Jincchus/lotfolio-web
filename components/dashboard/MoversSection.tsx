import Sparkline from '@/components/ui/Sparkline';
import ReturnRateText from '@/components/ui/ReturnRateText';
import Badge from '@/components/ui/Badge';
import Link from 'next/link';
import { fmtKRW, fmtUSD } from '@/lib/format';

interface StockMover {
  name: string;
  nameEn: string;
  symbol: string;
  market: 'KR' | 'US';
  price: number;
  changePct: number;
  currency: 'KRW' | 'USD';
  emoji: string;
  spark: number[];
}

const ACCENT_COLORS = [
  'var(--lf-coral)',
  'var(--lf-mint)',
  'var(--lf-sun)',
  'var(--lf-pink)',
  'var(--lf-sky)',
];

// Mock data — API 연결 후 교체
const MOCK_MOVERS: StockMover[] = [
  { name: '삼성전자', nameEn: 'Samsung Elec', symbol: '005930', market: 'KR', price: 78500,  changePct: 2.41,  currency: 'KRW', emoji: '📱', spark: [60,62,61,65,68,67,72,75,78] },
  { name: 'NVIDIA',   nameEn: 'NVIDIA',       symbol: 'NVDA',   market: 'US', price: 487.20, changePct: 5.12,  currency: 'USD', emoji: '🎮', spark: [40,42,45,48,52,55,58,62,68] },
  { name: '카카오',   nameEn: 'Kakao',        symbol: '035720', market: 'KR', price: 45200,  changePct: -1.85, currency: 'KRW', emoji: '💬', spark: [70,68,72,69,65,60,58,55,52] },
  { name: '네이버',   nameEn: 'Naver',        symbol: '035420', market: 'KR', price: 218000, changePct: 0.92,  currency: 'KRW', emoji: '🟢', spark: [55,58,57,60,62,61,63,65,64] },
  { name: 'SK하이닉스', nameEn: 'SK Hynix',  symbol: '000660', market: 'KR', price: 142500, changePct: -0.61, currency: 'KRW', emoji: '💾', spark: [80,78,75,76,72,70,71,68,66] },
];

function MoverRow({ stock, accent }: { stock: StockMover; accent: string }) {
  const isUp = stock.changePct >= 0;
  return (
    <Link
      href={`/stocks/${stock.market}/${stock.symbol}`}
      className="lf-stock-row flex items-center gap-3 bg-[var(--lf-paper)] border-[2.5px] border-[var(--lf-ink)] rounded-[var(--lf-radius)] shadow-[var(--lf-shadow-press)] p-[10px_12px] no-underline"
    >
      <div
        className="w-10 h-10 rounded-[10px] border-2 border-[var(--lf-ink)] grid place-items-center text-[22px] shrink-0"
        style={{ background: accent }}
      >
        {stock.emoji}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="font-extrabold text-[14px]">{stock.name}</span>
          <Badge variant={stock.market.toLowerCase() as 'kr' | 'us'}>{stock.market}</Badge>
        </div>
        <div className="text-[11px] text-[var(--lf-ink-soft)] font-medium mt-px">
          {stock.nameEn} · {stock.symbol}
        </div>
      </div>
      <Sparkline data={stock.spark} up={isUp} />
      <div className="text-right ml-1">
        <div className="mono text-[13.5px] font-bold">
          {stock.currency === 'USD' ? fmtUSD(stock.price) : fmtKRW(stock.price)}
        </div>
        <ReturnRateText value={stock.changePct} size="sm" />
      </div>
    </Link>
  );
}

export default function MoversSection() {
  return (
    <div className="mt-3.5">
      <div className="flex items-baseline justify-between px-[18px] py-[6px]">
        <div className="font-extrabold text-[16px] tracking-tight">
          Today&apos;s Movers
          <span className="ml-1.5 text-[11.5px] font-medium text-[var(--lf-ink-soft)]">오늘의 종목</span>
        </div>
        <span className="text-[12px] font-semibold text-[var(--lf-ink-soft)]">전체 ›</span>
      </div>
      <div className="lf-stack px-[18px]">
        {MOCK_MOVERS.map((s, i) => (
          <MoverRow key={s.symbol} stock={s} accent={ACCENT_COLORS[i % ACCENT_COLORS.length]} />
        ))}
      </div>
    </div>
  );
}
