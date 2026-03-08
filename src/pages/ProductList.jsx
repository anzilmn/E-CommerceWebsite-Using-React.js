import React, { useState, useMemo } from 'react';
import { useCart } from '../hooks/useCart';

function ProductList({ onSelectProduct, products, currentUser }) {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOption, setSortOption] = useState('default');
  const [searchTerm, setSearchTerm] = useState('');
  const [hoveredId, setHoveredId] = useState(null);

  const categories = useMemo(() => ['All', ...new Set(products.map(p => p.category))], [products]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (searchTerm) list = list.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    if (selectedCategory !== 'All') list = list.filter(p => p.category === selectedCategory);
    if (sortOption === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sortOption === 'price-desc') list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => a.id - b.id);
    return list;
  }, [searchTerm, selectedCategory, sortOption, products]);

  const handleAdd = (e, product) => {
    e.stopPropagation();
    if (!currentUser) { alert('Please sign in to add items to your cart.'); return; }
    addToCart(product);
    alert(`Added "${product.name}" to cart!`);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--obsidian)', paddingBottom: 80 }}>
      {/* Hero Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #111118 0%, #1a1625 50%, #111118 100%)',
        padding: '60px 40px 50px',
        textAlign: 'center',
        borderBottom: '1px solid var(--border)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative orbs */}
        <div style={{ position: 'absolute', top: -60, left: '20%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -80, right: '15%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />

        {currentUser && (
          <p className="anim-fadeup" style={{ color: 'var(--gold)', fontSize: '0.9rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12, opacity: 0.9 }}>
            Welcome back, {currentUser.name.split(' ')[0]}
          </p>
        )}
        <h1 className="anim-fadeup" style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 900, color: 'var(--text)', lineHeight: 1.1, marginBottom: 16 }}>
          Curated Excellence
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: 480, margin: '0 auto', lineHeight: 1.7 }}>
          Discover premium products hand-picked for the discerning shopper
        </p>
      </div>

      {/* Controls Bar */}
      <div style={{
        display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center',
        padding: '28px 40px',
        background: 'var(--deep)',
        borderBottom: '1px solid var(--border)',
        position: 'sticky', top: 68, zIndex: 10,
      }}>
        <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: 320 }}>
          <svg style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)', pointerEvents: 'none' }} width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input
            type="text" placeholder="Search products..." value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={{ width: '100%', padding: '11px 14px 11px 40px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text)', fontSize: '0.9rem', outline: 'none', transition: 'border-color 0.2s' }}
            onFocus={e => e.target.style.borderColor = 'var(--gold)'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
        </div>
        <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}
          style={{ flex: '1 1 180px', maxWidth: 220, padding: '11px 16px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text)', fontSize: '0.9rem', cursor: 'pointer', outline: 'none' }}>
          {categories.map(c => <option key={c} value={c} style={{ background: 'var(--card)' }}>{c}</option>)}
        </select>
        <select value={sortOption} onChange={e => setSortOption(e.target.value)}
          style={{ flex: '1 1 180px', maxWidth: 220, padding: '11px 16px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text)', fontSize: '0.9rem', cursor: 'pointer', outline: 'none' }}>
          <option value="default" style={{ background: 'var(--card)' }}>Sort: Relevance</option>
          <option value="price-asc" style={{ background: 'var(--card)' }}>Price: Low → High</option>
          <option value="price-desc" style={{ background: 'var(--card)' }}>Price: High → Low</option>
        </select>

        <span style={{ display: 'flex', alignItems: 'center', color: 'var(--text-dim)', fontSize: '0.85rem', paddingLeft: 4 }}>
          {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      {/* Category Pills */}
      <div style={{ display: 'flex', gap: 10, padding: '20px 40px', overflowX: 'auto', borderBottom: '1px solid var(--border)' }}>
        {categories.map(cat => (
          <button key={cat} onClick={() => setSelectedCategory(cat)} style={{
            padding: '7px 18px', borderRadius: 40, border: '1px solid',
            borderColor: selectedCategory === cat ? 'var(--gold)' : 'var(--border)',
            background: selectedCategory === cat ? 'var(--gold-dim)' : 'transparent',
            color: selectedCategory === cat ? 'var(--gold)' : 'var(--text-muted)',
            cursor: 'pointer', fontSize: '0.82rem', fontWeight: 500, whiteSpace: 'nowrap',
            transition: 'all 0.2s',
          }}>
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div style={{ padding: '40px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 28, maxWidth: 1500, margin: '0 auto' }}>
        {filtered.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '80px 0', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <p style={{ fontSize: '1.1rem' }}>No products found</p>
          </div>
        ) : filtered.map((product, i) => {
          const hovered = hoveredId === product.id;
          return (
            <div key={product.id}
              className="anim-fadeup"
              style={{
                animationDelay: `${Math.min(i * 0.04, 0.4)}s`,
                background: hovered ? 'var(--card-hover)' : 'var(--card)',
                border: `1px solid ${hovered ? 'var(--border-accent)' : 'var(--border)'}`,
                borderRadius: 'var(--radius)',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                transform: hovered ? 'translateY(-4px)' : 'none',
                boxShadow: hovered ? '0 16px 50px rgba(0,0,0,0.5), 0 0 20px rgba(212,175,55,0.08)' : '0 4px 20px rgba(0,0,0,0.3)',
                display: 'flex', flexDirection: 'column',
              }}
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image */}
              <div style={{ background: 'var(--surface)', height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' }} onClick={() => onSelectProduct(product)}>
                <img src={product.imagePath} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 16, transition: 'transform 0.35s ease', transform: hovered ? 'scale(1.06)' : 'scale(1)' }} />
                <div style={{ position: 'absolute', top: 12, right: 12, background: 'var(--card)', borderRadius: 20, padding: '4px 10px', fontSize: '0.72rem', color: 'var(--text-muted)', border: '1px solid var(--border)' }}>{product.category}</div>
              </div>

              {/* Content */}
              <div style={{ padding: '20px 22px 22px', display: 'flex', flexDirection: 'column', flex: 1 }} onClick={() => onSelectProduct(product)}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', fontWeight: 700, color: hovered ? 'var(--gold-light)' : 'var(--text)', marginBottom: 8, lineHeight: 1.3, transition: 'color 0.2s' }}>
                  {product.name}
                </h3>
                {product.description && (
                  <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)', lineHeight: 1.55, marginBottom: 16, flex: 1, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                    {product.description}
                  </p>
                )}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 14, borderTop: '1px solid var(--border)' }}>
                  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 700, color: 'var(--gold)' }}>
                    ${product.price.toFixed(2)}
                  </span>
                  <button onClick={e => handleAdd(e, product)}
                    style={{
                      padding: '9px 20px', borderRadius: 8,
                      background: currentUser ? 'linear-gradient(135deg, var(--gold), var(--gold-light))' : 'var(--surface)',
                      color: currentUser ? '#0c0c0f' : 'var(--text-muted)',
                      border: currentUser ? 'none' : '1px solid var(--border)',
                      cursor: currentUser ? 'pointer' : 'not-allowed',
                      fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.04em',
                      transition: 'transform 0.15s, box-shadow 0.15s',
                    }}
                    onMouseOver={e => { if (currentUser) { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(212,175,55,0.3)'; } }}
                    onMouseOut={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none'; }}
                  >
                    {currentUser ? 'Add to Cart' : 'Sign In'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ProductList;
