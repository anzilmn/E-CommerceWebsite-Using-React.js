import React from 'react';

const STEPS = [
  { name: 'Order Placed', dateKey: 'placedDate', icon: '📝' },
  { name: 'Processing', dateKey: 'processingDate', icon: '⚙️' },
  { name: 'Shipped', dateKey: 'shippedDate', icon: '📦' },
  { name: 'Out for Delivery', dateKey: 'outForDeliveryDate', icon: '🚚' },
  { name: 'Delivered', dateKey: 'deliveredDate', icon: '🏠' },
];

function OrderStatusPage({ order, onGoBack }) {
  if (!order) return <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: 80 }}>Order not found.</p>;

  const activeIndex = STEPS.reduce((last, step, i) => order[step.dateKey] ? i : last, -1);

  return (
    <div style={{ minHeight: 'calc(100vh - 70px)', background: 'var(--obsidian)', padding: '40px' }}>
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <button onClick={onGoBack} style={{ display: 'flex', alignItems: 'center', gap: 7, background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-muted)', borderRadius: 10, padding: '9px 16px', cursor: 'pointer', fontSize: '0.85rem', marginBottom: 36, transition: 'all 0.2s' }}
          onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--gold)'; }}
          onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)'; }}>
          ← Back to Orders
        </button>

        <div className="anim-fadeup" style={{ background: 'var(--card)', borderRadius: 20, border: '1px solid var(--border)', overflow: 'hidden' }}>
          {/* Header */}
          <div style={{ padding: '28px 32px', borderBottom: '1px solid var(--border)', background: 'linear-gradient(135deg, #16161d, #1c1c26)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>Order Tracking</p>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.7rem', fontWeight: 700, color: 'var(--text)' }}>
                  #{order.id.toString().padStart(4, '0')}
                </h2>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginBottom: 4 }}>{new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 700, color: 'var(--gold)' }}>${order.total.toFixed(2)}</p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div style={{ padding: '36px 32px' }}>
            <div style={{ position: 'relative' }}>
              {/* Vertical line */}
              <div style={{ position: 'absolute', left: 23, top: 24, bottom: 24, width: 2, background: 'var(--border)' }} />
              {/* Progress line */}
              <div style={{ position: 'absolute', left: 23, top: 24, width: 2, height: `${Math.max(0, (activeIndex / (STEPS.length - 1)) * 100)}%`, background: 'linear-gradient(to bottom, var(--gold), rgba(212,175,55,0.4))', transition: 'height 0.8s ease' }} />

              <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                {STEPS.map((step, i) => {
                  const done = !!order[step.dateKey];
                  const active = i === activeIndex + 1 && !done;
                  return (
                    <div key={step.name} style={{ display: 'flex', gap: 20, alignItems: 'flex-start', position: 'relative' }}>
                      <div style={{
                        width: 48, height: 48, borderRadius: '50%', flexShrink: 0, zIndex: 1,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
                        background: done ? 'linear-gradient(135deg, var(--gold), var(--gold-light))' : active ? 'var(--gold-dim)' : 'var(--surface)',
                        border: `2px solid ${done ? 'var(--gold)' : active ? 'var(--border-accent)' : 'var(--border)'}`,
                        boxShadow: done ? '0 0 16px rgba(212,175,55,0.3)' : 'none',
                        transition: 'all 0.3s',
                      }}>
                        {done ? '✓' : step.icon}
                      </div>
                      <div style={{ flex: 1, paddingTop: 10 }}>
                        <h4 style={{ fontWeight: 600, fontSize: '0.95rem', color: done ? 'var(--text)' : active ? 'var(--gold)' : 'var(--text-dim)', marginBottom: 4, transition: 'color 0.3s' }}>
                          {step.name}
                          {active && <span style={{ marginLeft: 10, fontSize: '0.72rem', color: 'var(--gold)', background: 'var(--gold-dim)', padding: '2px 10px', borderRadius: 20, border: '1px solid var(--border-accent)' }}>In Progress</span>}
                        </h4>
                        {order[step.dateKey] ? (
                          <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                            {new Date(order[step.dateKey]).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}
                          </p>
                        ) : (
                          <p style={{ color: 'var(--text-dim)', fontSize: '0.82rem' }}>Pending</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Items */}
            <div style={{ marginTop: 36, paddingTop: 28, borderTop: '1px solid var(--border)' }}>
              <h4 style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>Items in Order</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {order.items.map(item => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', background: 'var(--surface)', borderRadius: 10, border: '1px solid var(--border)' }}>
                    <span style={{ fontSize: '0.88rem', color: 'var(--text)' }}>{item.name} <span style={{ color: 'var(--text-muted)' }}>×{item.quantity}</span></span>
                    <span style={{ fontWeight: 600, color: 'var(--gold)', fontSize: '0.9rem' }}>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderStatusPage;
