import Link from 'next/link';

interface Props {
  greeting?: string;
  notificationCount?: number;
}

export default function Brand({ greeting, notificationCount = 0 }: Props) {
  return (
    <div className="flex items-center gap-2 px-[18px] pt-2 pb-3">
      <div
        className="w-[38px] h-[38px] rounded-full border-[2.5px] border-[var(--lf-ink)] grid place-items-center text-[20px] shrink-0"
        style={{
          background: 'linear-gradient(135deg, var(--lf-coral), var(--lf-sun))',
          boxShadow: 'var(--lf-shadow-press)',
        }}
      >
        🐻
      </div>
      <div className="flex-1">
        <div className="flex items-baseline gap-1.5 font-extrabold text-[22px] tracking-tight leading-none">
          Lotfolio
          <span className="text-[12px] font-semibold text-[var(--lf-ink-soft)]">랏폴리오</span>
        </div>
        {greeting && (
          <div className="text-[11.5px] font-medium text-[var(--lf-ink-soft)] mt-0.5">{greeting}</div>
        )}
      </div>
      <Link href="/alerts" className="lf-tab-icon relative" aria-label="알림">
        🔔
        {notificationCount > 0 && (
          <span
            className="absolute -top-1 -right-1 w-4 h-4 rounded-full grid place-items-center text-[9.5px] font-black text-white border-2 border-[var(--lf-ink)]"
            style={{ background: 'var(--lf-up)' }}
          >
            {notificationCount > 9 ? '9+' : notificationCount}
          </span>
        )}
      </Link>
    </div>
  );
}
