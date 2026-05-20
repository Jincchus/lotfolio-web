'use client';
import { useRouter } from 'next/navigation';

function TabBar({ active }: { active: string }) {
  const router = useRouter();
  const tabs = [
    { id: 'home',      path: '/',          ko: '홈',       icon: '🏠' },
    { id: 'portfolio', path: '/portfolio', ko: '포트폴리오', icon: '📊' },
    { id: 'search',    path: '/search',    ko: '검색',     icon: '🔍' },
    { id: 'alerts',    path: '/alerts',    ko: '알림',     icon: '🔔' },
    { id: 'settings',  path: '/settings',  ko: '설정',     icon: '⚙️' },
  ];
  return (
    <div className="lf-tabbar">
      {tabs.map(t => (
        <button key={t.id} className={'lf-tab ' + (active === t.id ? 'active' : '')} onClick={() => router.push(t.path)}>
          <div className="lf-tab-icon">{t.icon}</div>
          <span>{t.ko}</span>
        </button>
      ))}
    </div>
  );
}

export default function AlertsPage() {
  return (
    <>
      <div className="rwd-mobile">
        <div className="lf lf-canvas" style={{ display: 'flex', flexDirection: 'column', minHeight: '100%' }}>
          <div className="lf-brand">
            <div className="lf-brand-text">알림<span className="ko">Alerts</span></div>
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--lf-ink-soft)', fontWeight: 500 }}>
            준비 중입니다
          </div>
          <TabBar active="alerts" />
        </div>
      </div>
      <div className="rwd-desktop">
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--lf-bg)', color: 'var(--lf-ink-soft)', fontWeight: 500 }}>
          알림 페이지 준비 중
        </div>
      </div>
    </>
  );
}
