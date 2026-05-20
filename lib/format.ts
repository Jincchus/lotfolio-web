export const fmtKRW = (n: number): string => '₩' + n.toLocaleString('ko-KR');
export const fmtUSD = (n: number): string =>
  '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const fmtPct = (n: number): string => (n >= 0 ? '+' : '') + n.toFixed(2) + '%';
export const fmtSigned = (n: number, currency: 'KRW' | 'USD' = 'KRW'): string => {
  const sign = n >= 0 ? '+' : '−';
  const abs = Math.abs(n);
  return sign + (currency === 'KRW' ? '₩' : '$') + abs.toLocaleString('ko-KR');
};
export const colorForChange = (n: number): string =>
  n > 0 ? 'lf-up-text' : n < 0 ? 'lf-down-text' : 'text-[var(--lf-flat)]';
