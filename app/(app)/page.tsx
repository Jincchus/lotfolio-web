'use client';
import { useRouter } from 'next/navigation';

/* ── Formatters ── */
const fmtKRW = (n: number) => '₩' + n.toLocaleString('en-US');
const fmtUSD = (n: number) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtPct = (n: number) => (n >= 0 ? '+' : '') + n.toFixed(2) + '%';

/* ── Mock data ── */
const MOVERS = [
  { name: '삼성전자', en: 'Samsung Elec', code: '005930', mk: 'kr', price: 78500,  pct: 2.41,  spark: [60,62,61,65,68,67,72,75,78], emoji: '📱' },
  { name: 'NVIDIA',  en: 'NVIDIA',       code: 'NVDA',   mk: 'us', price: 487.20, pct: 5.12,  spark: [40,42,45,48,52,55,58,62,68], emoji: '🎮', ccy: 'USD' as const },
  { name: '카카오',  en: 'Kakao',        code: '035720', mk: 'kr', price: 45200,  pct: -1.85, spark: [70,68,72,69,65,60,58,55,52], emoji: '💬' },
  { name: '네이버',  en: 'Naver',        code: '035420', mk: 'kr', price: 218000, pct: 0.92,  spark: [55,58,57,60,62,61,63,65,64], emoji: '🟢' },
  { name: 'SK하이닉스', en: 'SK Hynix', code: '000660', mk: 'kr', price: 142500, pct: -0.61, spark: [80,78,75,76,72,70,71,68,66], emoji: '💾' },
];

const RECENT_TRADES = [
  { name: '삼성전자', side: 'BUY',  price: 78200, qty: 5,  time: '14:23', ccy: 'KRW' as const },
  { name: 'NVIDIA',  side: 'SELL', price: 482.10, qty: 2, time: '11:08', ccy: 'USD' as const },
  { name: '카카오',  side: 'BUY',  price: 46100,  qty: 10, time: '어제', ccy: 'KRW' as const },
];

/* ── Shared components ── */
function Sparkline({ data, up = true }: { data: number[]; up?: boolean }) {
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const W = 56, H = 22;
  const stepX = W / (data.length - 1);
  const points = data.map((v, i) => `${(i * stepX).toFixed(1)},${(H - ((v - min) / range) * H).toFixed(1)}`).join(' ');
  const stroke = up ? 'var(--lf-up)' : 'var(--lf-down)';
  return (
    <svg className="lf-spark" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
      <polyline points={points} fill="none" stroke={stroke} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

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
    { id: 'home',      icon: '🏠', ko: '홈',        path: '/',                badge: 0 },
    { id: 'portfolio', icon: '📊', ko: '포트폴리오', path: '/portfolio',       badge: 0 },
    { id: 'search',    icon: '🔍', ko: '검색',       path: '/search',          badge: 0 },
    { id: 'alerts',    icon: '🔔', ko: '알림',       path: '/alerts',          badge: 2 },
    { id: 'orders',    icon: '⏱️', ko: '미체결',     path: '/orders/pending',  badge: 3 },
    { id: 'settings',  icon: '⚙️', ko: '설정',       path: '/settings',        badge: 0 },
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
            {it.badge > 0 && (
              <span style={{ background: 'var(--lf-up)', color: '#fff', fontSize: 10, fontWeight: 800, padding: '2px 7px', borderRadius: 9999, border: '1.5px solid var(--lf-ink)' }}>{it.badge}</span>
            )}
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

/* ── Dashboard screens ── */
function MobileDashboard() {
  const accents = ['var(--lf-coral)', 'var(--lf-mint)', 'var(--lf-sun)', 'var(--lf-pink)', 'var(--lf-sky)'];
  return (
    <div className="lf lf-canvas" style={{ display: 'flex', flexDirection: 'column', minHeight: '100%' }}>
      <div className="lf-brand">
        <div className="lf-brand-mark">🐻</div>
        <div style={{ flex: 1 }}>
          <div className="lf-brand-text">Lotfolio<span className="ko">랏폴리오</span></div>
          <div style={{ fontSize: 11.5, fontWeight: 500, color: 'var(--lf-ink-soft)', marginTop: 2 }}>안녕하세요, 지우님 ☀️</div>
        </div>
        <button className="lf-tab-icon" style={{ position: 'relative' }} aria-label="알림">
          🔔
          <span style={{ position: 'absolute', top: -4, right: -4, width: 16, height: 16, borderRadius: 8, background: 'var(--lf-up)', color: '#fff', fontSize: 9.5, fontWeight: 800, display: 'grid', placeItems: 'center', border: '2px solid var(--lf-ink)' }}>2</span>
        </button>
      </div>

      <div className="lf-scroll" style={{ flex: 1 }}>
        {/* Asset card */}
        <div className="lf-card lf-card-lg coral" style={{ margin: '0 18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div className="lf-label">My Portfolio</div>
              <div className="lf-label-ko" style={{ marginTop: 2 }}>내 포트폴리오</div>
            </div>
            <div style={{ width: 44, height: 44, borderRadius: 12, border: '2.5px solid var(--lf-ink)', background: '#fff', display: 'grid', placeItems: 'center', fontSize: 22, boxShadow: 'var(--lf-shadow-press)', transform: 'rotate(6deg)' }}>🐻</div>
          </div>
          <div style={{ marginTop: 10 }}>
            <div className="lf-label" style={{ opacity: 0.85 }}>Total Value · 총 평가금액</div>
            <div className="mono" style={{ fontSize: 34, fontWeight: 800, marginTop: 2, lineHeight: 1.05, color: '#fff' }}>₩12,847,320</div>
          </div>
          <div style={{ marginTop: 12, display: 'flex', gap: 10, alignItems: 'stretch' }}>
            {[{ label: 'TODAY · 오늘', amt: '+₩324,580', pct: 2.59 }, { label: 'TOTAL · 전체', amt: '+₩1.84M', pct: 16.7 }].map(s => (
              <div key={s.label} style={{ flex: 1, background: 'rgba(255,255,255,0.92)', borderRadius: 10, border: '2px solid var(--lf-ink)', padding: '8px 10px' }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--lf-ink-soft)', letterSpacing: '0.06em' }}>{s.label}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 2 }}>
                  <span className="mono lf-up-text" style={{ fontSize: 15, fontWeight: 800 }}>{s.amt}</span>
                  <ReturnRate value={s.pct} size="sm" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Banners */}
        <div style={{ margin: '12px 18px 0' }}>
          <div className="lf-banner">
            <div className="lf-banner-icon">⏱️</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 800 }}>미체결 주문 3건</div>
              <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--lf-ink-soft)' }}>지정가 매수 2 · 매도 1</div>
            </div>
            <div style={{ fontWeight: 800, fontSize: 18 }}>›</div>
          </div>
        </div>
        <div style={{ margin: '10px 18px 0' }}>
          <div className="lf-banner alert">
            <div className="lf-banner-icon">🎯</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 800 }}>확인 필요 알림 2건</div>
              <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--lf-ink-soft)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                &quot;삼성전자 목표가 ₩78,000 도달&quot;
              </div>
            </div>
            <div style={{ fontWeight: 800, fontSize: 18 }}>›</div>
          </div>
        </div>

        {/* Movers */}
        <div style={{ marginTop: 14 }}>
          <div className="lf-h">
            <div className="lf-h-title">Today&apos;s Movers<span className="ko">오늘의 종목</span></div>
            <span className="lf-h-link">전체 ›</span>
          </div>
          <div className="lf-stack" style={{ padding: '0 18px' }}>
            {MOVERS.map((s, i) => {
              const isUp = s.pct >= 0;
              const ccy = 'ccy' in s && s.ccy === 'USD' ? 'USD' : 'KRW';
              return (
                <div key={s.code} className="lf-stock-row">
                  <div className="lf-stock-avatar" style={{ background: accents[i % accents.length] }}>{s.emoji}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontWeight: 800, fontSize: 14 }}>{s.name}</span>
                      <span className={'lf-badge ' + s.mk}>{s.mk.toUpperCase()}</span>
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--lf-ink-soft)', fontWeight: 500, marginTop: 1 }}>{s.en} · {s.code}</div>
                  </div>
                  <Sparkline data={s.spark} up={isUp} />
                  <div style={{ textAlign: 'right', marginLeft: 4 }}>
                    <div className="mono" style={{ fontSize: 13.5, fontWeight: 700 }}>{ccy === 'USD' ? fmtUSD(s.price) : fmtKRW(s.price)}</div>
                    <ReturnRate value={s.pct} size="sm" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent trades */}
        <div style={{ marginTop: 18 }}>
          <div className="lf-h">
            <div className="lf-h-title">Recent Trades<span className="ko">최근 체결</span></div>
            <span className="lf-h-link">전체 ›</span>
          </div>
          <div className="lf-stack" style={{ padding: '0 18px' }}>
            {RECENT_TRADES.map((t, i) => (
              <div key={i} style={{ background: 'var(--lf-paper)', border: '2.5px solid var(--lf-ink)', borderRadius: 14, boxShadow: 'var(--lf-shadow-press)', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, border: '2px solid var(--lf-ink)', background: t.side === 'BUY' ? 'var(--lf-up)' : 'var(--lf-down)', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 800 }}>
                  {t.side === 'BUY' ? '매수' : '매도'}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800, fontSize: 14 }}>{t.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--lf-ink-soft)', fontWeight: 500 }}>
                    <span className="mono">{t.ccy === 'USD' ? fmtUSD(t.price) : fmtKRW(t.price)}</span> × {t.qty}주 · {t.time}
                  </div>
                </div>
                <div style={{ fontWeight: 800, fontSize: 18, color: 'var(--lf-ink-soft)' }}>›</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ height: 18 }} />
      </div>

      <TabBar active="home" />
    </div>
  );
}

function DesktopDashboard() {
  const accents = ['var(--lf-coral)', 'var(--lf-mint)', 'var(--lf-sun)', 'var(--lf-pink)', 'var(--lf-sky)'];
  return (
    <div className="lf lf-canvas" style={{ display: 'flex', height: '100%', minHeight: '100vh' }}>
      <DesktopSidebar active="home" />
      <main style={{ flex: 1, minWidth: 0, overflow: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '20px 28px 16px' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1 }}>안녕하세요, 지우님 ☀️</div>
            <div style={{ fontSize: 13, color: 'var(--lf-ink-soft)', fontWeight: 500, marginTop: 4 }}>오늘도 좋은 하루 보내세요 · 2026.05.19 화요일</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="lf-btn">🔍 종목 검색</button>
            <button className="lf-btn coral">+ 매수</button>
          </div>
        </div>

        <div style={{ padding: '0 28px 32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 16, marginBottom: 16 }}>
            <div className="lf-card lf-card-lg coral" style={{ padding: '22px 26px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div className="lf-label" style={{ fontSize: 11.5 }}>My Portfolio · 내 포트폴리오</div>
                  <div className="mono" style={{ fontSize: 48, fontWeight: 800, color: '#fff', lineHeight: 1.05, marginTop: 8 }}>₩12,847,320</div>
                </div>
                <div style={{ width: 56, height: 56, borderRadius: 14, border: '2.5px solid var(--lf-ink)', background: '#fff', display: 'grid', placeItems: 'center', fontSize: 28, boxShadow: 'var(--lf-shadow-press)', transform: 'rotate(6deg)' }}>🐻</div>
              </div>
              <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
                {[{ label: 'TODAY · 오늘', amt: '+₩324,580', pct: 2.59 as number | null }, { label: 'TOTAL · 전체', amt: '+₩1,842,180', pct: 16.7 as number | null }, { label: 'PRINCIPAL · 원금', amt: '₩11,005,140', pct: null as number | null }].map(s => (
                  <div key={s.label} style={{ background: 'rgba(255,255,255,0.92)', borderRadius: 12, border: '2px solid var(--lf-ink)', padding: '10px 14px' }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--lf-ink-soft)', letterSpacing: '0.06em' }}>{s.label}</div>
                    <div className="mono" style={{ fontSize: 18, fontWeight: 800, marginTop: 4, color: s.pct && s.pct > 0 ? 'var(--lf-up)' : 'var(--lf-ink)' }}>{s.amt}</div>
                    {s.pct !== null && <div style={{ marginTop: 2 }}><ReturnRate value={s.pct} size="sm" /></div>}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[{ icon: '⏱️', title: '미체결 주문 3건', sub: '지정가 매수 2건 · 매도 1건', alert: false }, { icon: '🎯', title: '확인 필요 알림 2건', sub: '"삼성전자 목표가 ₩78,000 도달" · 5분 전', alert: true }].map(b => (
                <div key={b.title} className={'lf-banner' + (b.alert ? ' alert' : '')} style={{ padding: '14px 16px', height: '100%' }}>
                  <div className="lf-banner-icon">{b.icon}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 800 }}>{b.title}</div>
                    <div style={{ fontSize: 11.5, fontWeight: 500, color: 'var(--lf-ink-soft)', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{b.sub}</div>
                  </div>
                  <button className="lf-btn" style={{ height: 30, padding: '0 10px', fontSize: 11.5 }}>전체 보기</button>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 16 }}>
            <div className="lf-card lf-card-lg" style={{ padding: '18px 20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
                <div>
                  <div style={{ fontSize: 17, fontWeight: 800 }}>Today&apos;s Movers <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--lf-ink-soft)' }}>오늘의 종목</span></div>
                  <div style={{ fontSize: 11.5, color: 'var(--lf-ink-soft)', fontWeight: 500, marginTop: 2 }}>보유 · 관심 종목 중 변동 큰 순</div>
                </div>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--lf-ink-soft)' }}>전체 ›</span>
              </div>
              <div className="lf-stack">
                {MOVERS.map((s, i) => {
                  const isUp = s.pct >= 0;
                  const ccy = 'ccy' in s && s.ccy === 'USD' ? 'USD' : 'KRW';
                  return (
                    <div key={s.code} className="lf-stock-row">
                      <div className="lf-stock-avatar" style={{ background: accents[i % accents.length] }}>{s.emoji}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span style={{ fontWeight: 800, fontSize: 14 }}>{s.name}</span>
                          <span className={'lf-badge ' + s.mk}>{s.mk.toUpperCase()}</span>
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--lf-ink-soft)', fontWeight: 500, marginTop: 1 }}>{s.en} · {s.code}</div>
                      </div>
                      <Sparkline data={s.spark} up={isUp} />
                      <div style={{ textAlign: 'right', marginLeft: 4 }}>
                        <div className="mono" style={{ fontSize: 13.5, fontWeight: 700 }}>{ccy === 'USD' ? fmtUSD(s.price) : fmtKRW(s.price)}</div>
                        <ReturnRate value={s.pct} size="sm" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lf-card lf-card-lg" style={{ padding: '18px 20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
                <div style={{ fontSize: 17, fontWeight: 800 }}>Recent Trades <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--lf-ink-soft)' }}>최근 체결</span></div>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--lf-ink-soft)' }}>전체 ›</span>
              </div>
              <div className="lf-stack">
                {RECENT_TRADES.map((t, i) => (
                  <div key={i} style={{ background: 'var(--lf-paper)', border: '2px solid var(--lf-ink)', borderRadius: 12, boxShadow: 'var(--lf-shadow-press)', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, border: '2px solid var(--lf-ink)', background: t.side === 'BUY' ? 'var(--lf-up)' : 'var(--lf-down)', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 800 }}>{t.side === 'BUY' ? '매수' : '매도'}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 800, fontSize: 13 }}>{t.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--lf-ink-soft)', fontWeight: 500 }}>
                        <span className="mono">{t.ccy === 'USD' ? fmtUSD(t.price) : fmtKRW(t.price)}</span> × {t.qty}주
                      </div>
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--lf-ink-soft)', fontWeight: 600 }}>{t.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <>
      <div className="rwd-mobile">
        <MobileDashboard />
      </div>
      <div className="rwd-desktop">
        <DesktopDashboard />
      </div>
    </>
  );
}
