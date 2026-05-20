import { create } from 'zustand';

type OrderSide = 'buy' | 'sell';

interface OrderModalState {
  open: boolean;
  symbol: string | null;
  market: string | null;
  side: OrderSide;
  lotId: string | null;
}

interface OrderState {
  modal: OrderModalState;
  openModal: (symbol: string, market: string, side: OrderSide, lotId?: string | null) => void;
  closeModal: () => void;
}

const CLOSED: OrderModalState = { open: false, symbol: null, market: null, side: 'buy', lotId: null };

export const useOrderStore = create<OrderState>((set) => ({
  modal: CLOSED,
  openModal: (symbol, market, side, lotId = null) =>
    set({ modal: { open: true, symbol, market, side, lotId } }),
  closeModal: () => set({ modal: CLOSED }),
}));
