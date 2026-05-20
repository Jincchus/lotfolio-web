import { create } from 'zustand';

interface NotificationState {
  actionRequiredCount: number;
  unreadCount: number;
  setActionRequiredCount: (n: number) => void;
  setUnreadCount: (n: number) => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  actionRequiredCount: 0,
  unreadCount: 0,
  setActionRequiredCount: (actionRequiredCount) => set({ actionRequiredCount }),
  setUnreadCount: (unreadCount) => set({ unreadCount }),
}));
