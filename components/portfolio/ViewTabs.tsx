'use client';
import { useRouter, useSearchParams } from 'next/navigation';

type View = 'symbol' | 'lot' | 'analysis';

const OPTS: { id: View; label: string }[] = [
  { id: 'symbol',   label: '종목별' },
  { id: 'lot',      label: 'Lot별' },
  { id: 'analysis', label: '분석' },
];

export default function ViewTabs() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const view = (searchParams.get('view') as View) || 'symbol';

  return (
    <div className="px-[18px] pt-3">
      <div className="lf-seg">
        {OPTS.map((o) => (
          <button
            key={o.id}
            className={`lf-seg-btn ${view === o.id ? 'active' : ''}`}
            onClick={() => router.push(`/portfolio?view=${o.id}`)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
