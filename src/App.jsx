import React, { useState, useEffect } from 'react';
import ProductList from './pages/ProductList';
import CartPage from './pages/CartPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AdminDashboard from './pages/AdminDashboard';
import RegisterPage from './pages/RegisterPage';
import UserLoginPage from './pages/UserLoginPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import OrderStatusPage from './pages/OrderStatusPage';
import AdminOrderPage from './pages/AdminOrderPage';
import { useCart } from './hooks/useCart';
import { productData as initialProductData } from './data/products';
import './index.css';

const ADMIN_USER = 'admin';
const ADMIN_PASS = 'admin';

const load = (key, def) => { try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : def; } catch { return def; } };
const save = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} };

const AdminLoginScreen = ({ handleLogin, username, setUsername, password, setPassword, loginError, setCurrentPage }) => (
  <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--obsidian)' }}>
    <div className="anim-fadeup" style={{ width: 420, padding: '48px 40px', background: 'var(--card)', border: '1px solid var(--border-accent)', borderRadius: 'var(--radius)', boxShadow: '0 20px 60px rgba(0,0,0,0.7)' }}>
      <div style={{ textAlign: 'center', marginBottom: 36 }}>
        <div style={{ fontSize: 32, marginBottom: 10 }}>🛡️</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', color: 'var(--gold)', fontWeight: 700, letterSpacing: '0.03em' }}>Admin Access</h2>
        <p style={{ color: 'var(--text-muted)', marginTop: 6, fontSize: '0.9rem' }}>Enter your credentials to continue</p>
      </div>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div>
          <label style={labelStyle}>Username</label>
          <input type="text" value={username} onChange={e => setUsername(e.target.value)} placeholder="admin" style={inputStyle} required />
        </div>
        <div>
          <label style={labelStyle}>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••" style={inputStyle} required />
        </div>
        {loginError && <p style={{ color: 'var(--danger)', fontSize: '0.85rem', textAlign: 'center' }}>{loginError}</p>}
        <button type="submit" style={goldBtnStyle}>Sign In</button>
      </form>
      <button onClick={() => setCurrentPage('list')} style={{ marginTop: 18, width: '100%', padding: '12px', background: 'transparent', color: 'var(--text-muted)', border: '1px solid var(--border)', borderRadius: 10, cursor: 'pointer', fontSize: '0.9rem', transition: 'all 0.2s' }}
        onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--gold)'; }}
        onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)'; }}>
        ← Back to Store
      </button>
    </div>
  </div>
);

const labelStyle = { display: 'block', marginBottom: 8, fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' };
const inputStyle = { width: '100%', padding: '13px 16px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text)', fontSize: '0.95rem', outline: 'none', transition: 'border-color 0.2s' };
const goldBtnStyle = { padding: '14px', background: 'linear-gradient(135deg, var(--gold), var(--gold-light))', color: '#0c0c0f', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 700, fontSize: '0.95rem', letterSpacing: '0.05em', transition: 'transform 0.15s, box-shadow 0.15s' };

function App() {
  const initialUsers = [{ id: 1, name: 'Demo User', email: 'user@example.com', password: 'password123' }];
  const [users, setUsers] = useState(() => load('ecommerce_users', initialUsers));
  const [currentUser, setCurrentUser] = useState(() => load('ecommerce_currentUser', null));
  const [orders, setOrders] = useState(() => load('ecommerce_orders', []));
  const [products, setProducts] = useState(() => load('ecommerce_products', initialProductData));
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [currentPage, setCurrentPage] = useState('list');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartItems, clearCart } = useCart();
  const cartCount = cartItems.reduce((t, i) => t + i.quantity, 0);

  useEffect(() => { save('ecommerce_products', products); }, [products]);
  useEffect(() => { save('ecommerce_users', users); }, [users]);
  useEffect(() => { save('ecommerce_currentUser', currentUser); }, [currentUser]);
  useEffect(() => { save('ecommerce_orders', orders); }, [orders]);

  const handlePlaceOrder = (items, total, userId) => {
    const now = Date.now();
    const newOrder = { id: orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 1, userId, items, total, date: now, placedDate: now, processingDate: null, shippedDate: null, outForDeliveryDate: null, deliveredDate: null };
    setOrders(prev => [...prev, newOrder]);
    clearCart();
    setCurrentPage('orders');
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(order => {
      if (order.id !== orderId) return order;
      const now = Date.now();
      let u = { ...order };
      if (newStatus === 'Placed') u = { ...u, processingDate: null, shippedDate: null, outForDeliveryDate: null, deliveredDate: null };
      else if (newStatus === 'Processing' && !u.processingDate) u = { ...u, processingDate: now, shippedDate: null, outForDeliveryDate: null, deliveredDate: null };
      else if (newStatus === 'Shipped' && !u.shippedDate) u = { ...u, processingDate: u.processingDate || now, shippedDate: now, outForDeliveryDate: null, deliveredDate: null };
      else if (newStatus === 'Out for Delivery' && !u.outForDeliveryDate) u = { ...u, processingDate: u.processingDate || now, shippedDate: u.shippedDate || now, outForDeliveryDate: now, deliveredDate: null };
      else if (newStatus === 'Delivered' && !u.deliveredDate) u = { ...u, processingDate: u.processingDate || now, shippedDate: u.shippedDate || now, outForDeliveryDate: u.outForDeliveryDate || now, deliveredDate: now };
      return u;
    }));
  };

  const handleRegister = (newUser) => {
    if (users.some(u => u.email === newUser.email)) return false;
    const id = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
    setUsers(prev => [...prev, { id, ...newUser }]);
    return true;
  };

  const handleUserLogin = (email, pwd) => {
    const user = users.find(u => u.email === email && u.password === pwd);
    if (user) { setCurrentUser(user); setCurrentPage('list'); return true; }
    return false;
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'admin-orders': return <AdminOrderPage orders={orders} users={users} onUpdateOrderStatus={handleUpdateOrderStatus} onGoBack={() => setCurrentPage('admin')} />;
      case 'order-status': return <OrderStatusPage order={selectedOrder} onGoBack={() => setCurrentPage('orders')} />;
      case 'orders':
        const userOrders = orders.filter(o => o.userId === currentUser.id);
        return <OrderHistoryPage orders={userOrders} currentUser={currentUser} onSelectOrder={o => { setSelectedOrder(o); setCurrentPage('order-status'); }} setCurrentPage={setCurrentPage} />;
      case 'register': return <RegisterPage onRegister={handleRegister} setCurrentPage={setCurrentPage} />;
      case 'user-login': return <UserLoginPage onLogin={handleUserLogin} setCurrentPage={setCurrentPage} />;
      case 'login': return <AdminLoginScreen handleLogin={e => { e.preventDefault(); if (username === ADMIN_USER && password === ADMIN_PASS) { setCurrentPage('admin'); setLoginError(''); setUsername(''); setPassword(''); } else setLoginError('Invalid credentials.'); }} username={username} setUsername={setUsername} password={password} setPassword={setPassword} loginError={loginError} setCurrentPage={setCurrentPage} />;
      case 'admin': return <AdminDashboard onLogout={() => setCurrentPage('list')} products={products} setProducts={setProducts} setCurrentPage={setCurrentPage} />;
      case 'cart': return <CartPage onPlaceOrder={handlePlaceOrder} currentUser={currentUser} onBack={() => setCurrentPage('list')} />;
      case 'detail': return <ProductDetailPage product={selectedProduct} onGoBack={() => setCurrentPage('list')} currentUser={currentUser} />;
      default: return <ProductList onSelectProduct={p => { setSelectedProduct(p); setCurrentPage('detail'); }} products={products} currentUser={currentUser} />;
    }
  };

  const isFullPage = ['login', 'user-login', 'register'].includes(currentPage);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--obsidian)' }}>
      {/* PREMIUM NAVBAR */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 1000,
        background: 'rgba(12,12,15,0.92)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border)',
        padding: '0 40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 68,
      }}>
        {/* Logo */}
        <div onClick={() => setCurrentPage('list')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, var(--gold), var(--gold-light))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 900, color: '#0c0c0f' }}>L</div>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.35rem', fontWeight: 700, color: 'var(--text)', letterSpacing: '0.04em' }}>
            Luminos
          </span>
        </div>

        {/* Nav actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {currentUser ? (
            <>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginRight: 4 }}>
                Hello, <span style={{ color: 'var(--gold)', fontWeight: 600 }}>{currentUser.name.split(' ')[0]}</span>
              </span>
              <NavBtn onClick={() => setCurrentPage('orders')}>My Orders</NavBtn>
              <NavBtn onClick={() => { setCurrentUser(null); setCurrentPage('list'); }} danger>Log Out</NavBtn>
            </>
          ) : (
            <NavBtn gold onClick={() => setCurrentPage('user-login')}>Sign In</NavBtn>
          )}
          {!currentUser && currentPage !== 'admin' && (
            <NavBtn onClick={() => setCurrentPage('login')} subtle>Admin</NavBtn>
          )}
          <button onClick={() => setCurrentPage('cart')} style={{
            position: 'relative', display: 'flex', alignItems: 'center', gap: 8,
            padding: '9px 20px', background: 'var(--gold-dim)', border: '1px solid var(--border-accent)',
            borderRadius: 10, cursor: 'pointer', color: 'var(--gold)', fontWeight: 600, fontSize: '0.9rem',
            transition: 'all 0.2s',
          }}
            onMouseOver={e => e.currentTarget.style.background = 'rgba(212,175,55,0.22)'}
            onMouseOut={e => e.currentTarget.style.background = 'var(--gold-dim)'}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            Cart
            {cartCount > 0 && (
              <span style={{ position: 'absolute', top: -6, right: -6, background: 'var(--gold)', color: '#0c0c0f', borderRadius: '50%', width: 18, height: 18, fontSize: '0.7rem', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'glowPulse 2s infinite' }}>
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Thin gold line under nav */}
      <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, var(--gold-dim), transparent)' }} />

      <main>
        {renderContent()}
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '32px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 60 }}>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1rem', color: 'var(--gold)', opacity: 0.7 }}>Luminos</span>
        <span style={{ color: 'var(--text-dim)', fontSize: '0.8rem' }}>© 2025 Luminos. Premium Shopping Experience.</span>
      </footer>
    </div>
  );
}

const NavBtn = ({ children, onClick, gold, danger, subtle }) => (
  <button onClick={onClick} style={{
    padding: '9px 16px', background: 'transparent',
    border: `1px solid ${gold ? 'var(--gold)' : danger ? 'rgba(224,90,90,0.4)' : 'var(--border)'}`,
    borderRadius: 10, cursor: 'pointer', fontWeight: 500, fontSize: '0.88rem',
    color: gold ? 'var(--gold)' : danger ? 'var(--danger)' : 'var(--text-muted)',
    transition: 'all 0.2s',
  }}
    onMouseOver={e => { e.currentTarget.style.background = gold ? 'var(--gold-dim)' : danger ? 'rgba(224,90,90,0.1)' : 'var(--surface)'; }}
    onMouseOut={e => { e.currentTarget.style.background = 'transparent'; }}
  >
    {children}
  </button>
);

export default App;
