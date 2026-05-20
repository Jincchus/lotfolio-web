'use client';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';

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

export default function SettingsPage() {
  const { clear } = useAuthStore();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/logout`, { method: 'POST', credentials: 'include' });
    clear();
    router.replace('/login');
  };

  return (
    <>
      <div className="rwd-mobile">
        <div className="lf lf-canvas" style={{ display: 'flex', flexDirection: 'column', minHeight: '100%' }}>
          <div className="lf-brand">
            <div className="lf-brand-text">설정<span className="ko">Settings</span></div>
          </div>
          <div style={{ flex: 1, padding: '0 18px' }}>
            <div style={{ marginTop: 12 }}>
              <button onClick={handleLogout} className="lf-btn lg block dark">로그아웃</button>
            </div>
          </div>
          <TabBar active="settings" />
        </div>
      </div>
      <div className="rwd-desktop">
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--lf-bg)' }}>
          <button onClick={handleLogout} className="lf-btn lg dark">로그아웃</button>
        </div>
      </div>
    </>
  );
}
