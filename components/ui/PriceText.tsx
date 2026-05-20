import { fmtKRW, fmtUSD } from '@/lib/format';

interface Props {
  value: number;
  currency?: 'KRW' | 'USD';
  className?: string;
}

export default function PriceText({ value, currency = 'KRW', className = '' }: Props) {
  const formatted = currency === 'USD' ? fmtUSD(value) : fmtKRW(value);
  return (
    <span className={`mono ${className}`}>{formatted}</span>
  );
}
