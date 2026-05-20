'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const ITEMS = [
  { href: '/',          icon: '🏠', label: '홈' },
  { href: '/portfolio', icon: '📊', label: '포트폴리오' },
  { href: '/search',    icon: '🔍', label: '검색' },
  { href: '/alerts',    icon: '🔔', label: '알림' },
  { href: '/settings',  icon: '⚙️',  label: '설정' },
];

interface Props {
  actionRequiredCount?: number;
}

export default function SidebarNav({ actionRequiredCount = 0 }: Props) {
  const pathname = usePathname();
  return (
    <aside className="hidden lg:flex flex-col w-[220px] shrink-0 min-h-screen border-r-[2.5px] border-[var(--lf-ink)] bg-[var(--lf-paper)] sticky top-0">
      {/* Brand */}
      <div className="flex items-center gap-2 px-5 py-4 border-b-[2.5px] border-[var(--lf-ink)]">
        <div
          className="w-9 h-9 rounded-full border-[2.5px] border-[var(--lf-ink)] grid place-items-center text-lg shrink-0"
          style={{ background: 'linear-gradient(135deg, var(--lf-coral), var(--lf-sun))', boxShadow: 'var(--lf-shadow-press)' }}
        >
          🐻
        </div>
        <span className="font-extrabold text-lg tracking-tight">Lotfolio</span>
      </div>

      {/* Nav items */}
      <nav className="flex-1 p-3 flex flex-col gap-1">
        {ITEMS.map((item) => {
          const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-[var(--lf-radius-sm)] font-semibold text-[14px] transition-colors relative ${
                active
                  ? 'bg-[var(--lf-sun)] text-[var(--lf-ink)] border-[2px] border-[var(--lf-ink)]'
                  : 'hover:bg-[var(--color-warm-100)] text-[var(--lf-ink-soft)]'
              }`}
            >
              <span className="text-[18px]">{item.icon}</span>
              {item.label}
              {item.href === '/alerts' && actionRequiredCount > 0 && (
                <span
                  className="ml-auto w-5 h-5 rounded-full grid place-items-center text-[10px] font-black text-white border border-[var(--lf-ink)]"
                  style={{ background: 'var(--lf-up)' }}
                >
                  {actionRequiredCount > 9 ? '9+' : actionRequiredCount}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
