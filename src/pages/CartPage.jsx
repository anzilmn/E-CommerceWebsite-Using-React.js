import React, { useState } from 'react';
import { useCart } from '../hooks/useCart';

function CartPage({ onPlaceOrder, currentUser, onBack }) {
  const { cartItems, removeItem, incrementQuantity, decrementQuantity } = useCart();
  const [msg, setMsg] = useState('');
  const [delivery, setDelivery] = useState({ mobile: '', address: '', postcode: '', paymentMethod: 'Cash on Delivery' });
  const [hoveredRemove, setHoveredRemove] = useState(null);

  const subtotal = cartItems.reduce((t, i) => t + i.price * i.quantity, 0);
  const shipping = subtotal > 300 ? 0 : 25;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    if (!currentUser) { alert('Please sign in first.'); return; }
    if (!delivery.mobile || !delivery.address || !delivery.postcode) { alert('Please fill in all delivery details.'); return; }
    onPlaceOrder(cartItems, total, currentUser.id, delivery);
    setMsg('🎉 Order placed! Redirecting to order history…');
  };

  const inp = { width: '100%', padding: '11px 14px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text)', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.2s' };
  const lbl = { display: 'block', marginBottom: 7, fontSize: '0.76rem', fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.07em', textTransform: 'uppercase' };

  return (
    <div style={{ minHeight: 'calc(100vh - 70px)', background: 'var(--obsidian)', padding: '40px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 36 }}>
          <button onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: 7, background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-muted)', borderRadius: 10, padding: '9px 16px', cursor: 'pointer', fontSize: '0.85rem', transition: 'all 0.2s' }}
            onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--gold)'; }}
            onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)'; }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6"/></svg>
            Continue Shopping
          </button>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', fontWeight: 700, color: 'var(--text)' }}>
            Shopping Cart {cartItems.length > 0 && <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontFamily: "'DM Sans', sans-serif", fontWeight: 400 }}>({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})</span>}
          </h1>
        </div>

        {msg && (
          <div className="anim-fadeup" style={{ padding: '16px 20px', background: 'rgba(76,175,125,0.1)', border: '1px solid rgba(76,175,125,0.3)', borderRadius: 12, color: 'var(--success)', marginBottom: 24, fontWeight: 500 }}>{msg}</div>
        )}

        {cartItems.length === 0 && !msg ? (
          <div style={{ textAlign: 'center', padding: '100px 0' }}>
            <div style={{ fontSize: 64, marginBottom: 20 }}>🛍️</div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', color: 'var(--text)', marginBottom: 10 }}>Your cart is empty</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: 28 }}>Discover premium products in our collection</p>
            <button onClick={onBack} style={{ padding: '13px 32px', background: 'linear-gradient(135deg, var(--gold), var(--gold-light))', color: '#0c0c0f', border: 'none', borderRadius: 12, cursor: 'pointer', fontWeight: 700 }}>Browse Products</button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 28, alignItems: 'start' }}>
            {/* Cart Items */}
            <div style={{ background: 'var(--card)', borderRadius: 20, border: '1px solid var(--border)', overflow: 'hidden' }}>
              {cartItems.map((item, i) => (
                <div key={item.id} style={{ display: 'flex', gap: 20, padding: '24px 28px', borderBottom: i < cartItems.length - 1 ? '1px solid var(--border)' : 'none', alignItems: 'center', transition: 'background 0.2s' }}
                  onMouseOver={e => e.currentTarget.style.background = 'var(--card-hover)'}
                  onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
                  <div style={{ width: 90, height: 90, background: 'var(--surface)', borderRadius: 12, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, overflow: 'hidden' }}>
                    <img src={item.imagePath} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 8 }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1rem', color: 'var(--text)', marginBottom: 4, lineHeight: 1.3 }}>{item.name}</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.83rem', marginBottom: 14 }}>${item.price.toFixed(2)} each</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 0, border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden' }}>
                        <button onClick={() => decrementQuantity(item.id)} disabled={item.quantity <= 1} style={{ width: 36, height: 36, background: 'transparent', border: 'none', color: item.quantity <= 1 ? 'var(--text-dim)' : 'var(--text)', cursor: item.quantity <= 1 ? 'not-allowed' : 'pointer', fontSize: '1.1rem', transition: 'background 0.15s' }}
                          onMouseOver={e => { if (item.quantity > 1) e.currentTarget.style.background = 'var(--surface)'; }}
                          onMouseOut={e => e.currentTarget.style.background = 'transparent'}>−</button>
                        <span style={{ minWidth: 36, textAlign: 'center', fontWeight: 600, fontSize: '0.95rem', color: 'var(--text)' }}>{item.quantity}</span>
                        <button onClick={() => incrementQuantity(item.id)} style={{ width: 36, height: 36, background: 'transparent', border: 'none', color: 'var(--text)', cursor: 'pointer', fontSize: '1.1rem', transition: 'background 0.15s' }}
                          onMouseOver={e => e.currentTarget.style.background = 'var(--surface)'}
                          onMouseOut={e => e.currentTarget.style.background = 'transparent'}>+</button>
                      </div>
                      <button onClick={() => removeItem(item.id)} style={{ background: 'transparent', border: 'none', color: hoveredRemove === item.id ? 'var(--danger)' : 'var(--text-dim)', cursor: 'pointer', fontSize: '0.82rem', fontWeight: 500, transition: 'color 0.15s', padding: '6px 10px', borderRadius: 6 }}
                        onMouseOver={() => setHoveredRemove(item.id)}
                        onMouseOut={() => setHoveredRemove(null)}>Remove</button>
                    </div>
                  </div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', fontWeight: 700, color: 'var(--gold)', textAlign: 'right', flexShrink: 0 }}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div style={{ background: 'var(--card)', borderRadius: 20, border: '1px solid var(--border)', padding: 28, position: 'sticky', top: 88 }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', color: 'var(--text)', marginBottom: 20, paddingBottom: 16, borderBottom: '1px solid var(--border)' }}>Order Summary</h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  <span>Subtotal</span><span style={{ color: 'var(--text)' }}>${subtotal.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  <span>Shipping</span>
                  <span style={{ color: shipping === 0 ? 'var(--success)' : 'var(--text)', fontWeight: shipping === 0 ? 600 : 400 }}>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: "'Playfair Display', serif", fontSize: '1.3rem', fontWeight: 700, paddingTop: 14, borderTop: '1px solid var(--border)', color: 'var(--gold)' }}>
                  <span>Total</span><span>${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Delivery Details */}
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20, marginBottom: 20 }}>
                <h4 style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>Delivery Details</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div><label style={lbl}>Mobile Number</label><input type="text" style={inp} placeholder="+1 555 0000" value={delivery.mobile} onChange={e => setDelivery(p => ({ ...p, mobile: e.target.value }))} onFocus={e => e.target.style.borderColor = 'var(--gold)'} onBlur={e => e.target.style.borderColor = 'var(--border)'} /></div>
                  <div><label style={lbl}>Full Address</label><textarea style={{ ...inp, height: 70, resize: 'none', lineHeight: 1.5 }} placeholder="Street, city, state" value={delivery.address} onChange={e => setDelivery(p => ({ ...p, address: e.target.value }))} onFocus={e => e.target.style.borderColor = 'var(--gold)'} onBlur={e => e.target.style.borderColor = 'var(--border)'} /></div>
                  <div><label style={lbl}>Postcode / ZIP</label><input type="text" style={inp} placeholder="10001" value={delivery.postcode} onChange={e => setDelivery(p => ({ ...p, postcode: e.target.value }))} onFocus={e => e.target.style.borderColor = 'var(--gold)'} onBlur={e => e.target.style.borderColor = 'var(--border)'} /></div>
                  <div><label style={lbl}>Payment</label><select style={{ ...inp, cursor: 'pointer' }} value={delivery.paymentMethod} onChange={e => setDelivery(p => ({ ...p, paymentMethod: e.target.value }))}><option style={{ background: 'var(--card)' }}>Cash on Delivery</option></select></div>
                </div>
              </div>

              <button onClick={handleCheckout} disabled={!currentUser || cartItems.length === 0}
                style={{ width: '100%', padding: '16px', background: (!currentUser || cartItems.length === 0) ? 'var(--surface)' : 'linear-gradient(135deg, var(--gold), var(--gold-light))', color: (!currentUser || cartItems.length === 0) ? 'var(--text-dim)' : '#0c0c0f', border: 'none', borderRadius: 12, cursor: (!currentUser || cartItems.length === 0) ? 'not-allowed' : 'pointer', fontWeight: 700, fontSize: '0.95rem', letterSpacing: '0.04em', transition: 'transform 0.15s' }}
                onMouseOver={e => { if (currentUser && cartItems.length > 0) e.currentTarget.style.boxShadow = '0 6px 24px rgba(212,175,55,0.3)'; }}
                onMouseOut={e => e.currentTarget.style.boxShadow = 'none'}>
                {currentUser ? 'Place Order' : 'Sign In to Checkout'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartPage;
