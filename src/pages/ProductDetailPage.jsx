import React, { useState } from 'react';
import { useCart } from '../hooks/useCart';

function ProductDetailPage({ product, onGoBack, currentUser }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  if (!product) return <div style={{ color: 'var(--text-muted)', textAlign: 'center', padding: 80 }}>Product not found.</div>;

  const canAdd = !!currentUser;

  const handleAdd = () => {
    if (!canAdd) { alert('Please sign in to add items to your cart.'); return; }
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 70px)', background: 'var(--obsidian)', padding: '40px 40px 80px' }}>
      <button onClick={onGoBack} style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-muted)', borderRadius: 10, padding: '9px 18px', cursor: 'pointer', fontSize: '0.88rem', marginBottom: 40, transition: 'all 0.2s' }}
        onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--gold)'; }}
        onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)'; }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6"/></svg>
        Back to Products
      </button>

      <div className="anim-fadeup" style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}>
        {/* Image Panel */}
        <div style={{ background: 'var(--surface)', borderRadius: 20, border: '1px solid var(--border)', overflow: 'hidden', aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32 }}>
          <img src={product.imagePath} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'contain', transition: 'transform 0.4s ease' }}
            onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
        </div>

        {/* Info Panel */}
        <div style={{ paddingTop: 8 }}>
          <span style={{ display: 'inline-block', padding: '5px 14px', background: 'var(--gold-dim)', border: '1px solid var(--border-accent)', borderRadius: 40, color: 'var(--gold)', fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 20 }}>
            {product.category}
          </span>

          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', fontWeight: 800, color: 'var(--text)', lineHeight: 1.2, marginBottom: 20 }}>
            {product.name}
          </h1>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 28 }}>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.4rem', fontWeight: 700, color: 'var(--gold)' }}>
              ${product.price.toFixed(2)}
            </span>
            <span style={{ color: 'var(--success)', fontSize: '0.85rem', fontWeight: 500 }}>Free shipping over $300</span>
          </div>

          {product.description && (
            <div style={{ marginBottom: 32, padding: '20px 24px', background: 'var(--surface)', borderRadius: 12, border: '1px solid var(--border)', borderLeft: '3px solid var(--border-accent)' }}>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.75, fontSize: '0.95rem' }}>{product.description}</p>
            </div>
          )}

          {/* Feature tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 36 }}>
            {['Premium Quality', 'Fast Delivery', 'Easy Returns'].map(tag => (
              <span key={tag} style={{ padding: '5px 12px', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 20, fontSize: '0.78rem', color: 'var(--text-muted)' }}>✓ {tag}</span>
            ))}
          </div>

          <button onClick={handleAdd} style={{
            width: '100%', padding: '18px', borderRadius: 14,
            background: added ? 'var(--success)' : canAdd ? 'linear-gradient(135deg, var(--gold), var(--gold-light))' : 'var(--surface)',
            color: added ? '#fff' : canAdd ? '#0c0c0f' : 'var(--text-muted)',
            border: canAdd ? 'none' : '1px solid var(--border)',
            cursor: canAdd ? 'pointer' : 'not-allowed',
            fontWeight: 700, fontSize: '1.05rem', letterSpacing: '0.04em',
            transition: 'all 0.3s',
            boxShadow: canAdd && !added ? '0 6px 20px rgba(212,175,55,0.2)' : 'none',
          }}>
            {added ? '✓ Added to Cart!' : canAdd ? 'Add to Cart' : 'Sign In to Purchase'}
          </button>

          {!canAdd && (
            <p style={{ marginTop: 12, textAlign: 'center', color: 'var(--text-dim)', fontSize: '0.83rem' }}>
              You need to be signed in to make purchases
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;
