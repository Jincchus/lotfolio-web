'use client';
import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import type { User } from '@/types/index';

interface RefreshResponse {
  success: true;
  data: { accessToken: string; user: User };
}

export default function CallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setTokens = useAuthStore((s) => s.setTokens);

  useEffect(() => {
    const error = searchParams.get('error');
    if (error) { router.replace('/login'); return; }

    async function handleCallback() {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
      });
      if (!res.ok) { router.replace('/login'); return; }

      const body = await res.json() as RefreshResponse;
      setTokens(body.data.accessToken, body.data.user);
      router.replace('/');
    }

    void handleCallback();
  }, [router, searchParams, setTokens]);

  return (
    <main className="flex min-h-screen items-center justify-center text-gray-500">
      로그인 처리 중…
    </main>
  );
}
