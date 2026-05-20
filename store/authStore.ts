import { create } from 'zustand';
import type { User } from '@/types/index';

interface AuthState {
  accessToken: string | null;
  user: User | null;
  setTokens: (token: string, user?: User) => void;
  clear: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  user: null,
  setTokens: (accessToken, user) =>
    set((prev) => ({ accessToken, user: user ?? prev.user })),
  clear: () => set({ accessToken: null, user: null }),
}));
