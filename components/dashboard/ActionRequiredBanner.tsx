import Link from 'next/link';

interface Props {
  count?: number;
  preview?: string;
}

export default function ActionRequiredBanner({ count = 0, preview }: Props) {
  if (count === 0) return null;
  return (
    <div className="mx-[18px] mt-2.5">
      <Link href="/alerts?tab=action-required" className="lf-banner alert flex items-center gap-2.5 no-underline">
        <div className="w-8 h-8 rounded-lg border-2 border-[var(--lf-ink)] bg-[var(--lf-paper)] grid place-items-center text-base shrink-0">
          🎯
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[13px] font-extrabold">확인 필요 알림 {count}건</div>
          {preview && (
            <div className="text-[11px] font-medium text-[var(--lf-ink-soft)] truncate">
              &quot;{preview}&quot;
            </div>
          )}
        </div>
        <div className="text-lg font-extrabold">›</div>
      </Link>
    </div>
  );
}
