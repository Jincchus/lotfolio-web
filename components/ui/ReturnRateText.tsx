import { fmtPct } from '@/lib/format';

interface Props {
  value: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const fontSizeMap = { sm: '12px', md: '13.5px', lg: '18px' };
const arrowSizeRatio = 0.75;

export default function ReturnRateText({ value, size = 'md', className = '' }: Props) {
  const cls = value > 0 ? 'lf-up-text' : value < 0 ? 'lf-down-text' : 'text-[var(--lf-flat)]';
  const arrow = value > 0 ? '▲' : value < 0 ? '▼' : '·';
  const fs = fontSizeMap[size];
  const arrowFs = `${parseFloat(fs) * arrowSizeRatio}px`;
  return (
    <span className={`${cls} ${className}`} style={{ fontSize: fs, fontWeight: 700 }}>
      <span style={{ fontSize: arrowFs, marginRight: 2 }}>{arrow}</span>
      {fmtPct(Math.abs(value))}
    </span>
  );
}
