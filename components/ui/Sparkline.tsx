interface Props {
  data: number[];
  up?: boolean;
  width?: number;
  height?: number;
}

export default function Sparkline({ data, up = true, width = 56, height = 22 }: Props) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const stepX = width / (data.length - 1);
  const points = data
    .map((v, i) => `${(i * stepX).toFixed(1)},${(height - ((v - min) / range) * height).toFixed(1)}`)
    .join(' ');
  const stroke = up ? 'var(--lf-up)' : 'var(--lf-down)';
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      style={{ width: 56, height: 22, display: 'block', flexShrink: 0 }}
    >
      <polyline
        points={points}
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
