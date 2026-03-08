import React from 'react';

function OrderHistoryPage({ orders, currentUser, onSelectOrder, setCurrentPage }) {
  if (!currentUser) return <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: 80 }}>Please sign in to view your orders.</p>;

  return (
    <div style={{ minHeight: 'calc(100vh - 70px)', background: 'var(--obsidian)', padding: '40px' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <div style={{ marginBottom: 36 }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', color: 'var(--text)', marginBottom: 6 }}>Order History</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Track and manage your purchases</p>
        </div>

        {orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ fontSize: 52, marginBottom: 16 }}>📦</div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', color: 'var(--text)', marginBottom: 10 }}>No orders yet</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: 28 }}>Your order history will appear here</p>
            <button onClick={() => setCurrentPage('list')} style={{ padding: '13px 30px', background: 'linear-gradient(135deg, var(--gold), var(--gold-light))', color: '#0c0c0f', border: 'none', borderRadius: 12, cursor: 'pointer', fontWeight: 700 }}>Start Shopping</button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {orders.slice().reverse().map((order, i) => (
              <div key={order.id} className="anim-fadeup" style={{ animationDelay: `${i * 0.06}s`, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 16, padding: '24px 28px', display: 'flex', alignItems: 'center', gap: 24, transition: 'all 0.2s', cursor: 'default' }}
                onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--border-accent)'; e.currentTarget.style.background = 'var(--card-hover)'; }}
                onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--card)'; }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--gold-dim)', border: '1px solid var(--border-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>📦</div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--text)', marginBottom: 4, fontSize: '1.05rem' }}>
                    Order #{order.id.toString().padStart(4, '0')}
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.83rem' }}>
                    {new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} · {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', fontWeight: 700, color: 'var(--gold)', marginBottom: 8 }}>${order.total.toFixed(2)}</div>
                  <button onClick={() => onSelectOrder(order)} style={{ padding: '8px 18px', background: 'var(--gold-dim)', border: '1px solid var(--border-accent)', color: 'var(--gold)', borderRadius: 8, cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem', transition: 'all 0.2s' }}
                    onMouseOver={e => e.currentTarget.style.background = 'rgba(212,175,55,0.2)'}
                    onMouseOut={e => e.currentTarget.style.background = 'var(--gold-dim)'}>
                    Track Order →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <button onClick={() => setCurrentPage('list')} style={{ marginTop: 32, display: 'flex', alignItems: 'center', gap: 8, background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-muted)', borderRadius: 10, padding: '10px 20px', cursor: 'pointer', fontSize: '0.88rem', transition: 'all 0.2s' }}
          onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--gold)'; }}
          onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)'; }}>
          ← Continue Shopping
        </button>
      </div>
    </div>
  );
}

export default OrderHistoryPage;
