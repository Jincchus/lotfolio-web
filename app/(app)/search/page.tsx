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

export default function SearchPage() {
  return (
    <>
      <div className="rwd-mobile">
        <div className="lf lf-canvas" style={{ display: 'flex', flexDirection: 'column', minHeight: '100%' }}>
          <div className="lf-brand">
            <div className="lf-brand-text">검색<span className="ko">Search</span></div>
          </div>
          <div style={{ padding: '0 18px' }}>
            <input type="search" placeholder="종목명, 코드로 검색…" style={{ width: '100%', height: 44, padding: '0 14px', border: '2.5px solid var(--lf-ink)', borderRadius: 12, fontSize: 14, fontWeight: 500, background: 'var(--lf-paper)', outline: 'none' }} />
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--lf-ink-soft)', fontWeight: 500 }}>
            종목을 검색해보세요
          </div>
          <TabBar active="search" />
        </div>
      </div>
      <div className="rwd-desktop">
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--lf-bg)', color: 'var(--lf-ink-soft)', fontWeight: 500 }}>
          검색 페이지 준비 중
        </div>
      </div>
    </>
  );
}
