interface InfoItem {
  label: string;
  value: string;
}

const MOCK_INFO: InfoItem[] = [
  { label: '시가총액',   value: '468.5조' },
  { label: 'PER',        value: '12.4' },
  { label: 'PBR',        value: '1.32' },
  { label: '배당수익률', value: '1.85%' },
  { label: '52주 최고', value: '₩82,400' },
  { label: '52주 최저', value: '₩64,200' },
];

export default function StockInfo() {
  return (
    <div className="lf-card">
      <div className="font-extrabold text-[13px] mb-2">
        종목 정보 <span className="text-[var(--lf-ink-soft)] text-[11px] font-medium">· Info</span>
      </div>
      <div className="grid grid-cols-2 gap-y-2 gap-x-3 text-[12px]">
        {MOCK_INFO.map(({ label, value }) => (
          <div key={label} className="flex justify-between">
            <span className="text-[var(--lf-ink-soft)]">{label}</span>
            <span className="mono font-bold">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
