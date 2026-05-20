'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const TABS = [
  { href: '/',          icon: '🏠', label: '홈' },
  { href: '/portfolio', icon: '📊', label: '포트폴리오' },
  { href: '/search',    icon: '🔍', label: '검색' },
  { href: '/alerts',    icon: '🔔', label: '알림' },
  { href: '/settings',  icon: '⚙️',  label: '설정' },
];

interface Props {
  actionRequiredCount?: number;
}

export default function BottomTabNav({ actionRequiredCount = 0 }: Props) {
  const pathname = usePathname();
  return (
    <nav className="lf-tabbar lg:hidden">
      {TABS.map((tab) => {
        const active = tab.href === '/' ? pathname === '/' : pathname.startsWith(tab.href);
        return (
          <Link key={tab.href} href={tab.href} className={`lf-tab ${active ? 'active' : ''}`}>
            <div className="lf-tab-icon relative">
              {tab.icon}
              {tab.href === '/alerts' && actionRequiredCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-[14px] h-[14px] rounded-full grid place-items-center text-[8px] font-black text-white border border-[var(--lf-ink)]"
                  style={{ background: 'var(--lf-up)' }}
                >
                  {actionRequiredCount > 9 ? '9+' : actionRequiredCount}
                </span>
              )}
            </div>
            <span>{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
