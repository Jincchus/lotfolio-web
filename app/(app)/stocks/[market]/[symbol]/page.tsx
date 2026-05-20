'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const fmtKRW = (n: number) => '₩' + n.toLocaleString('en-US');
const fmtPct = (n: number) => (n >= 0 ? '+' : '') + n.toFixed(2) + '%';

const CHART_DATA = (() => {
  const pts: number[] = [];
  let v = 70000;
  for (let i = 0; i < 60; i++) {
    v += (Math.sin(i * 0.4) * 800) + (Math.random() - 0.4) * 600;
    pts.push(Math.max(65000, Math.min(82000, v)));
  }
  pts[pts.length - 1] = 78500;
  return pts;
})();

const ORDER_BOOK = {
  asks: [
    { price: 78900, qty: 8240 },
    { price: 78800, qty: 12503 },
    { price: 78700, qty: 6420 },
    { price: 78600, qty: 15890 },
    { price: 78500, qty: 9230 },
  ],
  current: 78500,
  bids: [
    { price: 78400, qty: 11250 },
    { price: 78300, qty: 8730 },
    { price: 78200, qty: 14620 },
    { price: 78100, qty: 5980 },
    { price: 78000, qty: 22140 },
  ],
};

function ReturnRate({ value, size = 'md' }: { value: number; size?: 'sm' | 'md' | 'lg' }) {
  const cls = value > 0 ? 'lf-up-text' : value < 0 ? 'lf-down-text' : '';
  const arrow = value > 0 ? '▲' : value < 0 ? '▼' : '·';
  const fs = size === 'sm' ? 12 : size === 'lg' ? 18 : 13.5;
  return (
    <span className={cls} style={{ fontSize: fs, fontWeight: 700 }}>
      <span style={{ fontSize: fs * 0.75, marginRight: 2 }}>{arrow}</span>
      {fmtPct(Math.abs(value))}
    </span>
  );
}

function MobileChart({ data }: { data: number[] }) {
  const W = 320, H = 140;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const stepX = W / (data.length - 1);
  const pts = data.map((v, i) => [i * stepX, H - ((v - min) / range) * H]);
  const linePoints = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const areaPoints = `0,${H} ${linePoints} ${W},${H}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ width: '100%', height: 140, display: 'block' }}>
      <defs>
        <linearGradient id="lfChartGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--lf-up)" stopOpacity="0.35" />
          <stop offset="1" stopColor="var(--lf-up)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map(p => (
        <line key={p} x1="0" x2={W} y1={H * p} y2={H * p} stroke="var(--border-default)" strokeWidth="1" strokeDasharray="3 3" />
      ))}
      <polygon points={areaPoints} fill="url(#lfChartGrad)" />
      <polyline points={linePoints} fill="none" stroke="var(--lf-up)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function DesktopChart({ data }: { data: number[] }) {
  const W = 800, H = 260;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const stepX = W / (data.length - 1);
  const pts = data.map((v, i) => [i * stepX, H - ((v - min) / range) * (H - 20) - 10]);
  const linePoints = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const areaPoints = `0,${H} ${linePoints} ${W},${H}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <linearGradient id="lfChartGradDesk" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--lf-up)" stopOpacity="0.32" />
          <stop offset="1" stopColor="var(--lf-up)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.2, 0.4, 0.6, 0.8].map(p => (
        <line key={p} x1="0" x2={W} y1={H * p} y2={H * p} stroke="var(--border-default)" strokeWidth="1" strokeDasharray="3 4" />
      ))}
      <polygon points={areaPoints} fill="url(#lfChartGradDesk)" />
      <polyline points={linePoints} fill="none" stroke="var(--lf-up)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function OrderBookPanel() {
  const maxQty = Math.max(...ORDER_BOOK.asks.map(a => a.qty), ...ORDER_BOOK.bids.map(b => b.qty));
  return (
    <div className="lf-card" style={{ padding: '12px 14px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span className="lf-label-ko" style={{ fontSize: 11 }}>호가 · Order Book</span>
        <span style={{ fontSize: 11, color: 'var(--lf-ink-soft)', fontWeight: 600 }}>실시간</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px 1fr', fontSize: 10, fontWeight: 700, color: 'var(--lf-ink-soft)', padding: '2px 0 6px' }}>
        <span style={{ textAlign: 'right', paddingRight: 8 }}>매도잔량</span>
        <span style={{ textAlign: 'center' }}>호가</span>
        <span style={{ paddingLeft: 8 }}>매수잔량</span>
      </div>
      {ORDER_BOOK.asks.map((a, i) => (
        <div key={'a' + i} className="lf-ob-row">
          <div className="bar ask" style={{ width: `${(a.qty / maxQty) * 100}%`, marginLeft: 'auto' }}>
            <span style={{ fontSize: 11 }}>{a.qty.toLocaleString()}</span>
          </div>
          <div className="price-cell" style={{ color: 'var(--lf-down)' }}>{a.price.toLocaleString()}</div>
          <div />
        </div>
      ))}
      <div style={{ margin: '4px 0', padding: '6px 8px', borderRadius: 8, background: 'var(--lf-ink)', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '2px solid var(--lf-ink)' }}>
        <span style={{ fontSize: 11, fontWeight: 700, opacity: 0.7 }}>현재가</span>
        <span className="mono" style={{ fontSize: 16, fontWeight: 800 }}>₩{ORDER_BOOK.current.toLocaleString()}</span>
        <span className="lf-up-text" style={{ fontSize: 11, fontWeight: 800 }}>+2.41%</span>
      </div>
      {ORDER_BOOK.bids.map((b, i) => (
        <div key={'b' + i} className="lf-ob-row">
          <div />
          <div className="price-cell" style={{ color: 'var(--lf-up)' }}>{b.price.toLocaleString()}</div>
          <div className="bar bid" style={{ width: `${(b.qty / maxQty) * 100}%` }}>
            <span style={{ fontSize: 11 }}>{b.qty.toLocaleString()}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function HoldingsPanel() {
  return (
    <div className="lf-card lf-card-lg mint">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div className="lf-label">My Position · 보유 현황</div>
        <span style={{ fontSize: 10.5, fontWeight: 800, padding: '3px 8px', borderRadius: 6, background: '#fff', color: 'var(--lf-ink)', border: '2px solid var(--lf-ink)' }}>Lot 3개 ▼</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 10 }}>
        {[{ l: '평균매수가', v: '₩71,200' }, { l: '보유수량', v: '18주' }, { l: '평가금액', v: '₩1,413,000' }, { l: '수익률', v: '+10.25%', up: true }].map(m => (
          <div key={m.l} style={{ background: 'rgba(255,255,255,0.92)', borderRadius: 10, border: '2px solid var(--lf-ink)', padding: '8px 10px' }}>
            <div className="lf-label-ko" style={{ fontSize: 10, color: 'var(--lf-ink-soft)' }}>{m.l}</div>
            <div className="mono" style={{ fontSize: 14, fontWeight: 800, color: m.up ? 'var(--lf-up)' : undefined }}>{m.v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DesktopSidebar({ active }: { active: string }) {
  const router = useRouter();
  const items = [
    { id: 'home',      icon: '🏠', ko: '홈',        path: '/',               badge: 0 },
    { id: 'portfolio', icon: '📊', ko: '포트폴리오', path: '/portfolio',      badge: 0 },
    { id: 'search',    icon: '🔍', ko: '검색',       path: '/search',         badge: 0 },
    { id: 'alerts',    icon: '🔔', ko: '알림',       path: '/alerts',         badge: 2 },
    { id: 'orders',    icon: '⏱️', ko: '미체결',     path: '/orders/pending', badge: 3 },
    { id: 'settings',  icon: '⚙️', ko: '설정',       path: '/settings',       badge: 0 },
  ];
  return (
    <aside style={{ width: 232, flexShrink: 0, padding: '20px 14px', background: 'var(--lf-paper)', borderRight: '2.5px solid var(--lf-ink)', display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 8px 16px' }}>
        <div className="lf-brand-mark" style={{ width: 36, height: 36, fontSize: 18 }}>🐻</div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 17, lineHeight: 1 }}>Lotfolio</div>
          <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--lf-ink-soft)', marginTop: 3 }}>랏폴리오</div>
        </div>
      </div>
      {items.map(it => {
        const isActive = it.id === active;
        return (
          <button key={it.id} onClick={() => router.push(it.path)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 12, background: isActive ? 'var(--lf-sun)' : 'transparent', border: isActive ? '2px solid var(--lf-ink)' : '2px solid transparent', boxShadow: isActive ? '2px 2px 0 var(--lf-ink)' : 'none', cursor: 'pointer', textAlign: 'left', width: '100%', fontWeight: isActive ? 800 : 600, fontSize: 13.5, color: 'var(--lf-ink)' }}>
            <span style={{ fontSize: 18 }}>{it.icon}</span>
            <span style={{ flex: 1 }}>{it.ko}</span>
            {it.badge > 0 && <span style={{ background: 'var(--lf-up)', color: '#fff', fontSize: 10, fontWeight: 800, padding: '2px 7px', borderRadius: 9999, border: '1.5px solid var(--lf-ink)' }}>{it.badge}</span>}
          </button>
        );
      })}
      <div style={{ flex: 1 }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: 'var(--lf-bg)', border: '2px solid var(--lf-ink)', borderRadius: 12, boxShadow: '2px 2px 0 var(--lf-ink)' }}>
        <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg, var(--lf-coral), var(--lf-pink))', border: '2px solid var(--lf-ink)', display: 'grid', placeItems: 'center', fontSize: 13 }}>지</div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 800 }}>지우</div>
          <div style={{ fontSize: 10, color: 'var(--lf-ink-soft)', fontWeight: 600 }}>토스증권 · 1234-***</div>
        </div>
      </div>
    </aside>
  );
}

function MobileStockDetail() {
  const router = useRouter();
  const periods = ['1일', '1주', '1월', '3월', '1년'];
  const [period, setPeriod] = useState('1월');

  return (
    <div className="lf lf-canvas" style={{ display: 'flex', flexDirection: 'column', minHeight: '100%' }}>
      <div className="lf-brand" style={{ paddingBottom: 8 }}>
        <button className="lf-tab-icon" style={{ background: 'var(--lf-paper)' }} onClick={() => router.back()}>‹</button>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontWeight: 800, fontSize: 15 }}>삼성전자 <span className="lf-badge kr" style={{ marginLeft: 6 }}>KR</span></div>
          <div style={{ fontSize: 10.5, color: 'var(--lf-ink-soft)', fontWeight: 500 }}>005930 · KOSPI</div>
        </div>
        <button className="lf-tab-icon">♡</button>
      </div>

      <div className="lf-scroll" style={{ flex: 1, paddingBottom: 78 }}>
        {/* Hero price card */}
        <div className="lf-card lf-card-lg" style={{ margin: '0 18px', background: 'linear-gradient(160deg, #FFE3E3 0%, #FFB8B8 100%)' }}>
          <div className="lf-label-ko" style={{ fontSize: 11 }}>현재가 · Live</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 2 }}>
            <span className="mono" style={{ fontSize: 38, fontWeight: 800, lineHeight: 1, color: 'var(--lf-ink)' }}>₩78,500</span>
          </div>
          <div style={{ marginTop: 6, display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <ReturnRate value={2.41} size="md" />
            <span className="mono lf-up-text" style={{ fontSize: 13, fontWeight: 700 }}>+₩1,850</span>
            <span style={{ fontSize: 11, color: 'var(--lf-ink-soft)', fontWeight: 600, marginLeft: 'auto' }}>거래량 24.3M</span>
          </div>
        </div>

        {/* Chart */}
        <div style={{ padding: '12px 18px 0' }}>
          <div className="lf-chart-wrap">
            <MobileChart data={CHART_DATA} />
            <div style={{ display: 'flex', gap: 6, justifyContent: 'space-between', marginTop: 8 }}>
              {periods.map(p => (
                <button key={p} onClick={() => setPeriod(p)} style={{ flex: 1, height: 30, border: '2px solid var(--lf-ink)', borderRadius: 8, background: period === p ? 'var(--lf-ink)' : 'transparent', color: period === p ? 'var(--lf-bg)' : 'var(--lf-ink)', fontWeight: 700, fontSize: 12 }}>{p}</button>
              ))}
            </div>
          </div>
        </div>

        {/* Holdings */}
        <div style={{ padding: '12px 18px 0' }}><HoldingsPanel /></div>

        {/* Order book */}
        <div style={{ padding: '12px 18px 0' }}><OrderBookPanel /></div>

        {/* Stock info */}
        <div style={{ padding: '12px 18px 0' }}>
          <div className="lf-card">
            <div style={{ fontWeight: 800, fontSize: 13, marginBottom: 8 }}>종목 정보 <span style={{ color: 'var(--lf-ink-soft)', fontSize: 11, fontWeight: 500 }}>· Info</span></div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', rowGap: 8, columnGap: 12, fontSize: 12 }}>
              {[{ l: '시가총액', v: '468.5조' }, { l: 'PER', v: '12.4' }, { l: 'PBR', v: '1.32' }, { l: '배당수익률', v: '1.85%' }, { l: '52주 최고', v: '₩82,400' }, { l: '52주 최저', v: '₩64,200' }].map(m => (
                <div key={m.l} style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--lf-ink-soft)' }}>{m.l}</span>
                  <span className="mono" style={{ fontWeight: 700 }}>{m.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom order bar */}
      <div style={{ position: 'sticky', bottom: 0, zIndex: 35, padding: '10px 16px 14px', background: 'var(--lf-bg)', borderTop: '2.5px solid var(--lf-ink)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <button className="lf-btn lg up block">매수<span style={{ fontSize: 11, opacity: 0.85, marginLeft: 4 }}>BUY</span></button>
        <button className="lf-btn lg down block">매도<span style={{ fontSize: 11, opacity: 0.85, marginLeft: 4 }}>SELL</span></button>
      </div>
    </div>
  );
}

function DesktopStockDetail() {
  const periods = ['1일', '1주', '1월', '3월', '1년'];
  const [period, setPeriod] = useState('1월');

  return (
    <div className="lf lf-canvas" style={{ display: 'flex', height: '100%', minHeight: '100vh' }}>
      <DesktopSidebar active="portfolio" />
      <main style={{ flex: 1, minWidth: 0, overflow: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '20px 28px 16px' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1 }}>
              삼성전자 <span className="lf-badge kr" style={{ fontSize: 11, verticalAlign: 'middle' }}>KR</span>
            </div>
            <div style={{ fontSize: 13, color: 'var(--lf-ink-soft)', fontWeight: 500, marginTop: 4 }}>Samsung Electronics · 005930 · KOSPI</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="lf-btn">♡ 관심</button>
            <button className="lf-btn up lg">매수</button>
            <button className="lf-btn down lg">매도</button>
          </div>
        </div>

        <div style={{ padding: '0 28px 32px' }}>
          {/* Hero price */}
          <div className="lf-card lf-card-lg" style={{ background: 'linear-gradient(160deg, #FFE3E3 0%, #FFB8B8 100%)', padding: '22px 26px', marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
              <div>
                <div className="lf-label-ko" style={{ fontSize: 11 }}>현재가 · Live</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 4 }}>
                  <span className="mono" style={{ fontSize: 48, fontWeight: 800, lineHeight: 1, color: 'var(--lf-ink)' }}>₩78,500</span>
                  <ReturnRate value={2.41} size="lg" />
                  <span className="mono lf-up-text" style={{ fontSize: 16, fontWeight: 700 }}>+₩1,850</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 22 }}>
                {[{ l: '시가', v: '₩76,800' }, { l: '고가', v: '₩78,900' }, { l: '저가', v: '₩76,500' }, { l: '거래량', v: '24.3M' }].map(m => (
                  <div key={m.l} style={{ textAlign: 'right' }}>
                    <div className="lf-label-ko" style={{ fontSize: 10.5 }}>{m.l}</div>
                    <div className="mono" style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>{m.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2-col layout */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 16, alignItems: 'flex-start' }}>
            {/* LEFT col */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="lf-card lf-card-lg" style={{ padding: '18px 20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div style={{ fontSize: 15, fontWeight: 800 }}>Price Chart <span style={{ fontWeight: 500, color: 'var(--lf-ink-soft)', fontSize: 11.5 }}>가격 차트</span></div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {periods.map(p => (
                      <button key={p} onClick={() => setPeriod(p)} style={{ height: 28, padding: '0 12px', border: '2px solid var(--lf-ink)', borderRadius: 8, background: period === p ? 'var(--lf-ink)' : 'transparent', color: period === p ? 'var(--lf-bg)' : 'var(--lf-ink)', fontWeight: 700, fontSize: 11.5, cursor: 'pointer' }}>{p}</button>
                    ))}
                  </div>
                </div>
                <div style={{ height: 280 }}>
                  <DesktopChart data={CHART_DATA} />
                </div>
              </div>

              <div className="lf-card lf-card-lg" style={{ padding: '18px 20px' }}>
                <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 12 }}>종목 정보 <span style={{ fontWeight: 500, color: 'var(--lf-ink-soft)', fontSize: 11.5 }}>Company Info</span></div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                  {[{ l: '시가총액', v: '468.5조' }, { l: 'PER', v: '12.4' }, { l: 'PBR', v: '1.32' }, { l: '배당수익률', v: '1.85%' }, { l: '52주 최고', v: '₩82,400' }, { l: '52주 최저', v: '₩64,200' }].map(m => (
                    <div key={m.l} style={{ background: 'var(--lf-bg)', border: '2px solid var(--lf-ink)', borderRadius: 10, padding: '10px 12px', boxShadow: '2px 2px 0 var(--lf-ink)' }}>
                      <div className="lf-label-ko" style={{ fontSize: 10 }}>{m.l}</div>
                      <div className="mono" style={{ fontSize: 14, fontWeight: 800, marginTop: 2 }}>{m.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT col */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <HoldingsPanel />
              <OrderBookPanel />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function StockDetailPage() {
  return (
    <>
      <div className="rwd-mobile">
        <MobileStockDetail />
      </div>
      <div className="rwd-desktop">
        <DesktopStockDetail />
      </div>
    </>
  );
}
