import { create } from 'zustand';

type ViewMode = 'symbol' | 'lot' | 'analysis';

interface PortfolioState {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  viewMode: 'symbol',
  setViewMode: (viewMode) => set({ viewMode }),
}));
