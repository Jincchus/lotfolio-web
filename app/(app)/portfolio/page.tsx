'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const fmtKRW = (n: number) => '₩' + n.toLocaleString('en-US');
const fmtUSD = (n: number) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtPct = (n: number) => (n >= 0 ? '+' : '') + n.toFixed(2) + '%';
const fmtSigned = (n: number, ccy: 'KRW' | 'USD' = 'KRW') => {
  const sign = n >= 0 ? '+' : '−';
  const abs = Math.abs(n);
  return sign + (ccy === 'KRW' ? '₩' : '$') + abs.toLocaleString('en-US');
};

const HOLDINGS = [
  { name: '삼성전자',  en: 'Samsung Elec', code: '005930', mk: 'kr', avg: 71200,  cur: 78500,  qty: 18, lots: 3, accent: 'var(--lf-coral)', emoji: '📱', ccy: 'KRW' as const },
  { name: 'NVIDIA',   en: 'NVIDIA',       code: 'NVDA',   mk: 'us', avg: 412.50, cur: 487.20, qty: 6,  lots: 2, accent: 'var(--lf-mint)',  emoji: '🎮', ccy: 'USD' as const },
  { name: '카카오',   en: 'Kakao',        code: '035720', mk: 'kr', avg: 49800,  cur: 45200,  qty: 22, lots: 4, accent: 'var(--lf-sun)',   emoji: '💬', ccy: 'KRW' as const },
  { name: '네이버',   en: 'Naver',        code: '035420', mk: 'kr', avg: 208000, cur: 218000, qty: 4,  lots: 1, accent: 'var(--lf-pink)',  emoji: '🟢', ccy: 'KRW' as const },
  { name: 'SK하이닉스', en: 'SK Hynix',  code: '000660', mk: 'kr', avg: 138000, cur: 142500, qty: 8,  lots: 2, accent: 'var(--lf-sky)',   emoji: '💾', ccy: 'KRW' as const },
];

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

function SymbolCard({ s }: { s: typeof HOLDINGS[number] }) {
  const principal = s.avg * s.qty;
  const value = s.cur * s.qty;
  const profit = value - principal;
  const pct = (profit / principal) * 100;
  const fmt = s.ccy === 'USD' ? fmtUSD : fmtKRW;
  return (
    <div className="lf-card" style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -2, left: -2, width: 56, height: 56, background: s.accent, borderRight: '2.5px solid var(--lf-ink)', borderBottom: '2.5px solid var(--lf-ink)', borderRadius: '14px 0 16px 0', display: 'grid', placeItems: 'center', fontSize: 24 }}>{s.emoji}</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', paddingLeft: 60 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontWeight: 800, fontSize: 15 }}>{s.name}</span>
            <span className={'lf-badge ' + s.mk}>{s.mk.toUpperCase()}</span>
          </div>
          <div style={{ fontSize: 11, color: 'var(--lf-ink-soft)', fontWeight: 500, marginTop: 2 }}>{s.en} · {s.code}</div>
        </div>
        <ReturnRate value={pct} size="md" />
      </div>
      <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        {[{ l: '평균', v: fmt(s.avg) }, { l: '현재가', v: fmt(s.cur) }, { l: '평가금액', v: fmt(value) }].map(m => (
          <div key={m.l} style={{ textAlign: m.l === '평가금액' ? 'right' : 'left' }}>
            <div className="lf-label-ko" style={{ fontSize: 10 }}>{m.l}</div>
            <div className="mono" style={{ fontSize: 12.5, fontWeight: 700, marginTop: 1 }}>{m.v}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1.5px dashed var(--border-default)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--lf-ink-soft)' }}>📦 Lot {s.lots}개 · {s.qty}주 보유</span>
        <span style={{ fontSize: 11.5, fontWeight: 800, color: pct >= 0 ? 'var(--lf-up)' : 'var(--lf-down)' }}>{fmtSigned(profit, s.ccy)} ›</span>
      </div>
    </div>
  );
}

function MobilePortfolio() {
  const [view, setView] = useState('symbol');
  const router = useRouter();
  const opts = [{ id: 'symbol', label: '종목별' }, { id: 'lot', label: 'Lot별' }, { id: 'analysis', label: '분석' }];
  const cats = [{ id: 'all', label: '전체', active: true }, { id: 'growth', label: '🌱 성장주' }, { id: 'div', label: '💰 배당주' }, { id: 'us', label: '🇺🇸 미국주' }, { id: 'semi', label: '💾 반도체' }, { id: 'plat', label: '📡 플랫폼' }];

  return (
    <div className="lf lf-canvas" style={{ display: 'flex', flexDirection: 'column', minHeight: '100%' }}>
      <div className="lf-brand">
        <button className="lf-tab-icon" style={{ background: 'var(--lf-paper)' }} onClick={() => router.back()}>‹</button>
        <div className="lf-brand-text" style={{ flex: 1, justifyContent: 'center', display: 'flex', fontSize: 18 }}>
          Portfolio<span className="ko">포트폴리오</span>
        </div>
        <button className="lf-tab-icon">⇅</button>
      </div>

      <div className="lf-scroll" style={{ flex: 1 }}>
        {/* Portfolio header */}
        <div className="lf-card lf-card-lg" style={{ margin: '0 18px', background: 'linear-gradient(160deg, #FFD256 0%, #FF9D3D 100%)', color: 'var(--lf-ink)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontWeight: 800, fontSize: 13, letterSpacing: '0.04em' }}>TOTAL RETURN · 총 수익률</div>
              <div className="mono" style={{ fontSize: 40, fontWeight: 800, lineHeight: 1, marginTop: 4, color: 'var(--lf-up)' }}>+16.7%</div>
              <div className="mono" style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>+₩1,842,180</div>
            </div>
            <div style={{ width: 56, height: 56, borderRadius: '50%', border: '2.5px solid var(--lf-ink)', background: '#fff', display: 'grid', placeItems: 'center', fontSize: 28, boxShadow: 'var(--lf-shadow-press)', transform: 'rotate(-6deg)' }}>🚀</div>
          </div>
          <div style={{ marginTop: 12, display: 'flex', gap: 8, paddingTop: 12, borderTop: '2px dashed rgba(26,20,16,0.25)' }}>
            {[{ l: '투자원금', v: '₩11,005,140' }, { l: '평가금액', v: '₩12,847,320' }].map(m => (
              <div key={m.l} style={{ flex: 1 }}>
                <div className="lf-label-ko" style={{ fontSize: 10.5 }}>{m.l}</div>
                <div className="mono" style={{ fontSize: 14, fontWeight: 700 }}>{m.v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* View segmented */}
        <div style={{ padding: '12px 18px 0' }}>
          <div className="lf-seg">
            {opts.map(o => (
              <button key={o.id} className={view === o.id ? 'active' : ''} onClick={() => setView(o.id)}>{o.label}</button>
            ))}
          </div>
        </div>

        {/* Category filter */}
        <div className="lf-hscroll" style={{ paddingTop: 10 }}>
          {cats.map(c => (
            <span key={c.id} className={'lf-chip ' + (c.active ? 'active' : '')}>{c.label}</span>
          ))}
        </div>

        {/* Sort row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 18px 8px' }}>
          <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--lf-ink-soft)' }}>5개 종목 · 9개 Lot</span>
          <button className="lf-chip" style={{ height: 26, fontSize: 11.5 }}>수익률 ↓</button>
        </div>

        <div className="lf-stack" style={{ padding: '0 18px' }}>
          {HOLDINGS.map(s => <SymbolCard key={s.code} s={s} />)}
        </div>
        <div style={{ height: 18 }} />
      </div>

      <TabBar active="portfolio" />
    </div>
  );
}

function DesktopPortfolio() {
  const [view, setView] = useState('symbol');
  const [selected, setSelected] = useState(HOLDINGS[0]);

  return (
    <div className="lf lf-canvas" style={{ display: 'flex', height: '100%', minHeight: '100vh' }}>
      <DesktopSidebar active="portfolio" />
      <main style={{ flex: 1, minWidth: 0, overflow: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '20px 28px 16px' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1 }}>Portfolio</div>
            <div style={{ fontSize: 13, color: 'var(--lf-ink-soft)', fontWeight: 500, marginTop: 4 }}>포트폴리오 · 5개 종목 · 9개 Lot</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="lf-btn">⇅ 정렬</button>
            <button className="lf-btn coral">+ 종목 추가</button>
          </div>
        </div>

        <div style={{ padding: '0 28px 32px' }}>
          {/* Metrics ribbon */}
          <div className="lf-card lf-card-lg" style={{ background: 'linear-gradient(160deg, #FFD256 0%, #FF9D3D 100%)', padding: '20px 26px', marginBottom: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr 56px', gap: 18, alignItems: 'center' }}>
              <div>
                <div className="lf-label-ko" style={{ fontSize: 11 }}>TOTAL RETURN · 총 수익률</div>
                <div className="mono lf-up-text" style={{ fontSize: 42, fontWeight: 800, lineHeight: 1, marginTop: 4 }}>+16.7%</div>
              </div>
              {[{ l: '투자원금', v: '₩11,005,140' }, { l: '평가금액', v: '₩12,847,320' }, { l: '평가손익', v: '+₩1,842,180', up: true }].map(m => (
                <div key={m.l}>
                  <div className="lf-label-ko" style={{ fontSize: 11 }}>{m.l}</div>
                  <div className="mono" style={{ fontSize: 20, fontWeight: 800, marginTop: 2, color: m.up ? 'var(--lf-up)' : 'inherit' }}>{m.v}</div>
                </div>
              ))}
              <div style={{ width: 56, height: 56, borderRadius: '50%', border: '2.5px solid var(--lf-ink)', background: '#fff', display: 'grid', placeItems: 'center', fontSize: 28, boxShadow: 'var(--lf-shadow-press)', transform: 'rotate(-6deg)' }}>🚀</div>
            </div>
          </div>

          {/* View + categories */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 14, flexWrap: 'wrap' }}>
            <div className="lf-seg" style={{ width: 320 }}>
              {[{ id: 'symbol', label: '종목별' }, { id: 'lot', label: 'Lot별' }, { id: 'analysis', label: '분석' }].map(o => (
                <button key={o.id} className={view === o.id ? 'active' : ''} onClick={() => setView(o.id)}>{o.label}</button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8, flex: 1, overflow: 'auto', scrollbarWidth: 'none' }}>
              {[{ label: '전체', active: true }, { label: '🌱 성장주' }, { label: '💰 배당주' }, { label: '🇺🇸 미국주' }, { label: '💾 반도체' }, { label: '📡 플랫폼' }].map((c, i) => (
                <span key={i} className={'lf-chip ' + (c.active ? 'active' : '')}>{c.label}</span>
              ))}
            </div>
          </div>

          {/* 2-col: list + detail panel */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 16, alignItems: 'flex-start' }}>
            {/* Holdings list */}
            <div className="lf-stack">
              {HOLDINGS.map(s => {
                const principal = s.avg * s.qty;
                const value = s.cur * s.qty;
                const profit = value - principal;
                const pct = (profit / principal) * 100;
                const fmt = s.ccy === 'USD' ? fmtUSD : fmtKRW;
                const isSelected = selected.code === s.code;
                return (
                  <div key={s.code} onClick={() => setSelected(s)} style={{ background: 'var(--lf-paper)', border: '2.5px solid var(--lf-ink)', borderRadius: 14, boxShadow: isSelected ? '4px 4px 0 var(--lf-ink)' : 'var(--lf-shadow-press)', padding: '12px 16px', display: 'grid', gridTemplateColumns: '44px 1.4fr 1fr 1fr 1fr 100px 24px', gap: 14, alignItems: 'center', cursor: 'pointer', outline: isSelected ? '2px solid var(--lf-coral)' : 'none', outlineOffset: isSelected ? 3 : 0 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 10, border: '2px solid var(--lf-ink)', background: s.accent, display: 'grid', placeItems: 'center', fontSize: 22 }}>{s.emoji}</div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontWeight: 800, fontSize: 14 }}>{s.name}</span>
                        <span className={'lf-badge ' + s.mk}>{s.mk.toUpperCase()}</span>
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--lf-ink-soft)', fontWeight: 500, marginTop: 1 }}>{s.en} · {s.code} · Lot {s.lots}개</div>
                    </div>
                    <div><div className="lf-label-ko" style={{ fontSize: 9.5 }}>평균</div><div className="mono" style={{ fontSize: 13, fontWeight: 700 }}>{fmt(s.avg)}</div></div>
                    <div><div className="lf-label-ko" style={{ fontSize: 9.5 }}>현재가</div><div className="mono" style={{ fontSize: 13, fontWeight: 700 }}>{fmt(s.cur)}</div></div>
                    <div><div className="lf-label-ko" style={{ fontSize: 9.5 }}>평가금액</div><div className="mono" style={{ fontSize: 13, fontWeight: 700 }}>{fmt(value)}</div></div>
                    <div style={{ textAlign: 'right' }}>
                      <ReturnRate value={pct} size="md" />
                      <div className="mono" style={{ fontSize: 11.5, fontWeight: 700, marginTop: 2, color: pct >= 0 ? 'var(--lf-up)' : 'var(--lf-down)' }}>{fmtSigned(profit, s.ccy)}</div>
                    </div>
                    <div style={{ color: 'var(--lf-ink-soft)', fontWeight: 800, fontSize: 18, textAlign: 'right' }}>›</div>
                  </div>
                );
              })}
            </div>

            {/* Detail panel */}
            <div style={{ position: 'sticky', top: 16 }}>
              <div className="lf-card lf-card-lg" style={{ background: selected.accent, padding: '18px 20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: 11.5, fontWeight: 700, opacity: 0.75 }}>SELECTED · 선택</div>
                    <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>{selected.name}</div>
                    <div style={{ fontSize: 11.5, fontWeight: 600, opacity: 0.7, marginTop: 2 }}>{selected.en} · {selected.code}</div>
                  </div>
                  <div style={{ width: 56, height: 56, borderRadius: 14, border: '2.5px solid var(--lf-ink)', background: '#fff', display: 'grid', placeItems: 'center', fontSize: 28, boxShadow: 'var(--lf-shadow-press)' }}>{selected.emoji}</div>
                </div>
              </div>

              <div className="lf-card lf-card-lg" style={{ marginTop: 12, padding: '16px 18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
                  <div style={{ fontSize: 14, fontWeight: 800 }}>Lot 내역 <span style={{ fontWeight: 500, color: 'var(--lf-ink-soft)', fontSize: 11 }}>{selected.lots}개</span></div>
                  <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--lf-ink-soft)' }}>목표임박순 ↓</span>
                </div>
                <div className="lf-stack">
                  {Array.from({ length: selected.lots }).map((_, i) => {
                    const buyPrice = selected.avg + (i - 1) * 1200;
                    const qty = Math.max(1, Math.floor(selected.qty / selected.lots) + (i === 0 ? selected.qty % selected.lots : 0));
                    const fmt = selected.ccy === 'USD' ? fmtUSD : fmtKRW;
                    const pct = ((selected.cur - buyPrice) / buyPrice) * 100;
                    return (
                      <div key={i} style={{ border: '2px solid var(--lf-ink)', borderRadius: 10, padding: '10px 12px', background: 'var(--lf-bg)', boxShadow: '2px 2px 0 var(--lf-ink)', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: 8, alignItems: 'center' }}>
                        <div>
                          <div className="lf-label-ko" style={{ fontSize: 9.5 }}>매수일</div>
                          <div style={{ fontSize: 12, fontWeight: 700 }}>25.{(11 - i).toString().padStart(2, '0')}.{(3 + i * 7).toString().padStart(2, '0')}</div>
                        </div>
                        <div>
                          <div className="lf-label-ko" style={{ fontSize: 9.5 }}>매수가 · 수량</div>
                          <div className="mono" style={{ fontSize: 12, fontWeight: 700 }}>{fmt(buyPrice)} × {qty}</div>
                        </div>
                        <div>
                          <div className="lf-label-ko" style={{ fontSize: 9.5 }}>수익률</div>
                          <ReturnRate value={pct} size="sm" />
                        </div>
                        {i === 0 && pct > 5 ? (
                          <span className="lf-badge" style={{ color: '#fff', background: 'var(--lf-up)', borderColor: 'var(--lf-up)' }}>🎯 임박</span>
                        ) : <span />}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 12 }}>
                <button className="lf-btn lg up block">매수</button>
                <button className="lf-btn lg down block">매도</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function PortfolioPage() {
  return (
    <>
      <div className="rwd-mobile">
        <MobilePortfolio />
      </div>
      <div className="rwd-desktop">
        <DesktopPortfolio />
      </div>
    </>
  );
}
