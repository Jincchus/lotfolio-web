'use client';

export default function LoginPage() {
  const loginUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/toss`;

  return (
    <div className="lf-rwd" style={{ minHeight: '100vh' }}>
      {/* ── MOBILE ── */}
      <div className="rwd-mobile">
        <MobileLogin loginUrl={loginUrl} />
      </div>

      {/* ── DESKTOP ── */}
      <div className="rwd-desktop">
        <DesktopLogin loginUrl={loginUrl} />
      </div>
    </div>
  );
}

function MobileLogin({ loginUrl }: { loginUrl: string }) {
  return (
    <div className="lf lf-login" style={{ minHeight: '100vh' }}>
      <div className="lf-login-hero">
        <div className="lf-login-mark">🐻</div>
        <div className="lf-login-title">Lotfolio</div>
        <div style={{ fontWeight: 600, color: 'var(--lf-ink-soft)', marginTop: 4, fontSize: 14 }}>
          랏폴리오 · 로트 단위로 관리하는 주식
        </div>
        <div className="lf-login-sub" style={{ marginTop: 18, maxWidth: 280 }}>
          매수 한 건마다 독립적으로 추적하고,<br />
          목표가에 도달하면 알려드려요.
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 24, flexWrap: 'wrap', justifyContent: 'center' }}>
          <span className="lf-chip">📦 Lot 단위 추적</span>
          <span className="lf-chip">🎯 목표가 알림</span>
          <span className="lf-chip">🔗 토스증권 연동</span>
        </div>
      </div>

      <div className="lf-stack" style={{ paddingBottom: 16 }}>
        <a
          href={loginUrl}
          className="lf-btn lg block"
          style={{ background: '#0064FF', color: '#fff', textDecoration: 'none' }}
        >
          <span style={{ fontSize: 16, fontWeight: 800 }}>토스</span>
          <span>로 시작하기</span>
        </a>
        <button className="lf-btn lg block" style={{ background: '#FEE500', color: '#1A1410' }}>
          <span style={{ fontWeight: 700 }}>카카오로 시작하기</span>
        </button>
        <button className="lf-btn lg block dark">
          <span>Apple로 시작하기</span>
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 4px 4px', justifyContent: 'center' }}>
          <span style={{ fontSize: 12, color: 'var(--lf-ink-soft)' }}>이미 계정이 있나요?</span>
          <button style={{ background: 'transparent', border: 0, fontWeight: 700, fontSize: 12, color: 'var(--lf-ink)', textDecoration: 'underline' }}>
            이메일로 로그인
          </button>
        </div>
      </div>
    </div>
  );
}

function DesktopLogin({ loginUrl }: { loginUrl: string }) {
  return (
    <div className="lf" style={{ display: 'flex', height: '100%', minHeight: '100vh', background: 'var(--lf-bg)' }}>
      {/* LEFT — hero panel */}
      <div style={{
        flex: 1.1, minWidth: 0, padding: '48px 56px',
        background:
          'radial-gradient(circle at 25% 30%, rgba(255,210,86,0.75) 0, transparent 50%),' +
          'radial-gradient(circle at 80% 80%, rgba(255,138,92,0.45) 0, transparent 50%),' +
          'radial-gradient(circle at 15% 90%, rgba(255,182,200,0.55) 0, transparent 45%),' +
          'var(--lf-bg)',
        borderRight: '2.5px solid var(--lf-ink)',
        display: 'flex', flexDirection: 'column',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.18,
          backgroundImage: 'radial-gradient(var(--lf-ink) 0.8px, transparent 0.8px)',
          backgroundSize: '18px 18px', mixBlendMode: 'multiply',
        }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, position: 'relative' }}>
          <div className="lf-brand-mark" style={{ width: 44, height: 44, fontSize: 22 }}>🐻</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 22, lineHeight: 1 }}>Lotfolio</div>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--lf-ink-soft)', marginTop: 4 }}>랏폴리오</div>
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
          <div style={{ fontSize: 56, fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.05, color: 'var(--lf-ink)' }}>
            로트 단위로<br />관리하는 주식.
          </div>
          <div style={{ fontSize: 17, fontWeight: 500, color: 'var(--lf-ink-soft)', marginTop: 16, maxWidth: 480, lineHeight: 1.5 }}>
            매수 한 건마다 독립적으로 추적하고,<br />
            목표가에 도달하면 알려드려요.<br />
            <span style={{ fontSize: 13 }}>토스증권 계좌와 연동되어 실시간으로 작동합니다.</span>
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 32, flexWrap: 'wrap' }}>
            {[
              { ic: '📦', t: 'Lot 단위 추적', d: '매수 건마다 독립 관리' },
              { ic: '🎯', t: '목표가 알림',   d: '이익실현 · 손절가 자동' },
              { ic: '🔗', t: '토스증권 연동', d: '실시간 시세 + 자동 동기화' },
            ].map(f => (
              <div key={f.t} style={{
                background: 'var(--lf-paper)', border: '2.5px solid var(--lf-ink)',
                borderRadius: 14, boxShadow: 'var(--lf-shadow)',
                padding: '14px 16px', width: 184,
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10, border: '2px solid var(--lf-ink)',
                  background: 'var(--lf-sun)', display: 'grid', placeItems: 'center', fontSize: 18,
                  marginBottom: 8,
                }}>{f.ic}</div>
                <div style={{ fontSize: 13, fontWeight: 800 }}>{f.t}</div>
                <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--lf-ink-soft)', marginTop: 2 }}>{f.d}</div>
              </div>
            ))}
          </div>
          <div style={{
            position: 'absolute', right: -40, top: 20, width: 120, height: 120,
            background: 'var(--lf-coral)', border: '3px solid var(--lf-ink)',
            borderRadius: '50%', boxShadow: '5px 5px 0 var(--lf-ink)',
            display: 'grid', placeItems: 'center', fontSize: 60,
            transform: 'rotate(-8deg)',
          }}>🚀</div>
        </div>
        <div style={{ position: 'relative', fontSize: 11, color: 'var(--lf-ink-soft)', fontWeight: 500 }}>
          © 2026 Lotfolio · 본 서비스는 투자 정보 제공이며 매매 권유가 아닙니다
        </div>
      </div>

      {/* RIGHT — login form */}
      <div style={{
        flex: 1, minWidth: 0, padding: '48px 64px',
        background: 'var(--lf-paper)',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
      }}>
        <div style={{ maxWidth: 380, width: '100%', margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '4px 10px', borderRadius: 9999,
            background: 'var(--lf-bg)', border: '2px solid var(--lf-ink)',
            fontSize: 11, fontWeight: 700, marginBottom: 20,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: 3, background: 'var(--lf-up)' }} />
            BETA · 베타 서비스
          </div>
          <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
            지금 시작하기
          </div>
          <div style={{ fontSize: 13, color: 'var(--lf-ink-soft)', fontWeight: 500, marginTop: 8 }}>
            소셜 계정으로 1초 만에 시작할 수 있어요
          </div>
          <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <a
              href={loginUrl}
              className="lf-btn lg block"
              style={{ background: '#0064FF', color: '#fff', justifyContent: 'flex-start', padding: '0 18px', textDecoration: 'none' }}
            >
              <span style={{
                width: 28, height: 28, borderRadius: 8, background: '#fff',
                color: '#0064FF', display: 'grid', placeItems: 'center',
                fontWeight: 800, fontSize: 13, marginRight: 10,
              }}>T</span>
              <span style={{ fontWeight: 700 }}>토스</span>
              <span style={{ marginLeft: 6 }}>로 시작하기</span>
              <span style={{ marginLeft: 'auto', fontSize: 11, opacity: 0.85 }}>추천</span>
            </a>
            <button className="lf-btn lg block" style={{ background: '#FEE500', color: '#1A1410', justifyContent: 'flex-start', padding: '0 18px' }}>
              <span style={{
                width: 28, height: 28, borderRadius: 8, background: 'var(--lf-ink)',
                color: '#FEE500', display: 'grid', placeItems: 'center',
                fontWeight: 800, fontSize: 14, marginRight: 10,
              }}>K</span>
              <span style={{ fontWeight: 700 }}>카카오로 시작하기</span>
            </button>
            <button className="lf-btn lg block dark" style={{ justifyContent: 'flex-start', padding: '0 18px' }}>
              <span style={{
                width: 28, height: 28, borderRadius: 8, background: '#fff',
                color: 'var(--lf-ink)', display: 'grid', placeItems: 'center',
                fontWeight: 800, fontSize: 16, marginRight: 10,
              }}>⌘</span>
              <span style={{ fontWeight: 700 }}>Apple로 시작하기</span>
            </button>
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12, margin: '22px 0',
            fontSize: 11, fontWeight: 700, color: 'var(--lf-ink-soft)',
          }}>
            <div style={{ flex: 1, height: 0, borderTop: '1.5px dashed var(--border-default)' }} />
            <span>또는</span>
            <div style={{ flex: 1, height: 0, borderTop: '1.5px dashed var(--border-default)' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <label style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--lf-ink-soft)' }}>이메일</label>
            <input
              type="email"
              placeholder="you@example.com"
              style={{
                height: 44, padding: '0 14px',
                border: '2px solid var(--lf-ink)', borderRadius: 10,
                fontSize: 14, fontWeight: 500, outline: 'none',
                background: 'var(--lf-bg)',
              }}
            />
            <button className="lf-btn lg block dark">이메일로 계속하기</button>
          </div>
        </div>
      </div>
    </div>
  );
}
