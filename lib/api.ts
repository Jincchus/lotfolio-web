import { useAuthStore } from '@/store/authStore';

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? '';

async function tryRefresh(): Promise<string | null> {
  const res = await fetch(`${BASE_URL}/auth/refresh`, {
    method: 'POST',
    credentials: 'include',
  });
  if (!res.ok) return null;
  const data = await res.json() as { accessToken: string };
  return data.accessToken;
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const { accessToken, setTokens, clear } = useAuthStore.getState();

  const headers = new Headers(init.headers);
  headers.set('Content-Type', 'application/json');
  if (accessToken) headers.set('Authorization', `Bearer ${accessToken}`);

  let res = await fetch(`${BASE_URL}${path}`, { ...init, headers, credentials: 'include' });

  if (res.status === 401) {
    const newToken = await tryRefresh();
    if (!newToken) {
      clear();
      if (typeof window !== 'undefined') window.location.href = '/login';
      throw new Error('Unauthorized');
    }
    setTokens(newToken);
    headers.set('Authorization', `Bearer ${newToken}`);
    res = await fetch(`${BASE_URL}${path}`, { ...init, headers, credentials: 'include' });
  }

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`[${res.status}] ${path}: ${body}`);
  }

  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

export const api = {
  get: <T>(path: string) => request<T>(path, { method: 'GET' }),
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'POST', body: body !== undefined ? JSON.stringify(body) : undefined }),
  put: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'PUT', body: body !== undefined ? JSON.stringify(body) : undefined }),
  delete: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
};
