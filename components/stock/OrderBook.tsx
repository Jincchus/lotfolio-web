const ORDER_BOOK = {
  asks: [
    { price: 78900, qty: 8240 },
    { price: 78800, qty: 12503 },
    { price: 78700, qty: 6420 },
    { price: 78600, qty: 15890 },
    { price: 78500, qty: 9230 },
  ],
  current: 78500,
  currentPct: 2.41,
  bids: [
    { price: 78400, qty: 11250 },
    { price: 78300, qty: 8730 },
    { price: 78200, qty: 14620 },
    { price: 78100, qty: 5980 },
    { price: 78000, qty: 22140 },
  ],
};

export default function OrderBook() {
  const maxQty = Math.max(...ORDER_BOOK.asks.map((a) => a.qty), ...ORDER_BOOK.bids.map((b) => b.qty));
  return (
    <div className="lf-card" style={{ padding: '12px 14px' }}>
      <div className="flex justify-between mb-1.5">
        <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--lf-ink-soft)' }}>호가 · Order Book</span>
        <span style={{ fontSize: 11, color: 'var(--lf-ink-soft)', fontWeight: 600 }}>실시간</span>
      </div>
      <div className="lf-ob-row" style={{ fontSize: 10, fontWeight: 700, color: 'var(--lf-ink-soft)', paddingBottom: 6 }}>
        <span style={{ textAlign: 'right', paddingRight: 8 }}>매도잔량</span>
        <span style={{ textAlign: 'center' }}>호가</span>
        <span style={{ paddingLeft: 8 }}>매수잔량</span>
      </div>
      {ORDER_BOOK.asks.map((a, i) => (
        <div key={i} className="lf-ob-row">
          <div className="lf-ob-bar ask" style={{ width: `${(a.qty / maxQty) * 100}%` }}>
            {a.qty.toLocaleString()}
          </div>
          <div className="lf-ob-price" style={{ color: 'var(--lf-down)' }}>{a.price.toLocaleString()}</div>
          <div />
        </div>
      ))}
      <div
        className="my-1 px-2 py-1.5 rounded-lg flex justify-between items-center border-2 border-[var(--lf-ink)]"
        style={{ background: 'var(--lf-ink)', color: '#fff' }}
      >
        <span style={{ fontSize: 11, fontWeight: 700, opacity: 0.7 }}>현재가</span>
        <span className="mono" style={{ fontSize: 16, fontWeight: 800 }}>₩{ORDER_BOOK.current.toLocaleString()}</span>
        <span className="lf-up-text" style={{ fontSize: 11, fontWeight: 800 }}>+{ORDER_BOOK.currentPct}%</span>
      </div>
      {ORDER_BOOK.bids.map((b, i) => (
        <div key={i} className="lf-ob-row">
          <div />
          <div className="lf-ob-price" style={{ color: 'var(--lf-up)' }}>{b.price.toLocaleString()}</div>
          <div className="lf-ob-bar bid" style={{ width: `${(b.qty / maxQty) * 100}%` }}>
            {b.qty.toLocaleString()}
          </div>
        </div>
      ))}
    </div>
  );
}
