// ---- API Envelope ----

export interface ApiSuccess<T> {
  success: true;
  data: T;
}

export interface ApiError {
  success: false;
  error: { code: string; message: string };
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

// ---- Domain ----

export type Market = 'KR' | 'US';
export type Currency = 'KRW' | 'USD';
export type OrderSide = 'buy' | 'sell';
export type OrderStatus = 'REQUESTING' | 'PENDING' | 'PARTIAL' | 'FILLED' | 'FAILED' | 'CANCELLED';

export interface User {
  id: number;
  name: string | null;
  role: 'user' | 'admin';
  defaultCategoryId: number | null;
}

export interface Stock {
  id: number;
  symbol: string;
  market: Market;
  name: string;
  currency: Currency;
}

export interface Lot {
  id: number;
  stockId: number;
  stock?: Stock;
  initialQuantity: string;
  remainingQuantity: string;
  purchasePrice: string;
  purchasedAt: string;
  exchangeRateAtPurchase: string | null;
  categoryId: number | null;
  source: 'APP' | 'EXTERNAL' | 'AUTO_BUY';
  memo: string | null;
  needsReview: boolean;
  createdAt: string;
}

export interface Order {
  id: number;
  stockId: number;
  tossOrderId: string | null;
  orderType: 'LIMIT' | 'MARKET';
  side: 'BUY' | 'SELL';
  quantity: string;
  price: string | null;
  status: OrderStatus;
  filledQuantity: string;
  avgFillPrice: string | null;
  lotId: number | null;
  idempotencyKey: string;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: number;
  name: string;
  createdAt: string;
  rules?: CategoryRule[];
}

export interface CategoryRule {
  id: number;
  categoryId: number;
  targetProfitRate: string;
  sellRatio: string;
  orderIndex: number;
}

export interface PositionRule {
  id: number;
  lotId: number;
  targetProfitRate: string;
  sellRatio: string;
  orderIndex: number;
  isExecuted: boolean;
  executedAt: string | null;
}

export interface WatchlistItem {
  id: number;
  symbol: string;
  market: Market;
  name: string;
  currency: Currency;
  currentPrice?: string;
  changeRate?: string;
  createdAt: string;
}

export interface PriceAlert {
  id: number;
  symbol: string;
  market: Market;
  name: string;
  alertType: 'ABOVE' | 'BELOW' | 'PROFIT_RATE';
  targetValue: string;
  isTriggered: boolean;
  isActive: boolean;
  createdAt: string;
}

export interface Notification {
  id: number;
  type: 'TRADE_BUY' | 'TRADE_SELL' | 'PRICE_ALERT' | 'SYNC_DISCREPANCY';
  title: string;
  body: string | null;
  isRead: boolean;
  createdAt: string;
}

export interface PortfolioSummary {
  totalInvestment: string;
  totalEvaluation: string;
  totalReturnRate: string;
  todayPnl: string;
  todayPnlRate: string;
  realizedPnl: string;
  unrealizedPnl: string;
}

export interface Holding {
  symbol: string;
  market: Market;
  name: string;
  currency: Currency;
  totalRemainingQty: string;
  totalInvestment: string;
  currentPrice?: string;
  unrealizedPnl?: string;
  returnRate?: string;
  lotCount: number;
}

// ---- Request Bodies ----

export interface BuyOrderRequest {
  symbol: string;
  market: Market;
  orderType: 'LIMIT' | 'MARKET';
  quantity: number;
  price?: number;
  idempotency_key: string;
}

export interface SellOrderRequest extends BuyOrderRequest {
  lotId?: number;
}
