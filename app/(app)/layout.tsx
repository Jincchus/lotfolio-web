'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { accessToken, setTokens, clear } = useAuthStore();

  useEffect(() => {
    if (accessToken) return;
    fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/refresh`, {
      method: 'POST',
      credentials: 'include',
    })
      .then(async (res) => {
        if (!res.ok) { clear(); router.replace('/login'); return; }
        const data = await res.json() as { success: true; data: { accessToken: string } };
        setTokens(data.data.accessToken);
      })
      .catch(() => { clear(); router.replace('/login'); });
  }, [accessToken, router, setTokens, clear]);

  if (!accessToken) {
    return (
      <div className="lf-rwd" style={{ minHeight: '100vh' }}>
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--lf-bg)' }}>
          <div style={{ color: 'var(--lf-ink-soft)', fontWeight: 500 }}>로딩 중…</div>
        </div>
      </div>
    );
  }

  return (
    <div className="lf-rwd" style={{ minHeight: '100vh' }}>
      {children}
    </div>
  );
}
