import React, { useState } from 'react';

const inp = { width: '100%', padding: '13px 16px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text)', fontSize: '0.95rem', outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box' };
const lbl = { display: 'block', marginBottom: 8, fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' };

function UserLoginPage({ onLogin, setCurrentPage }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 400));
    const ok = onLogin(email, password);
    setLoading(false);
    if (!ok) setError('Invalid email or password. Try user@example.com / password123');
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 70px)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--obsidian)', padding: 20 }}>
      <div className="anim-fadeup" style={{ width: '100%', maxWidth: 440, padding: '52px 44px', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 20, boxShadow: '0 24px 80px rgba(0,0,0,0.7)' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--gold-dim)', border: '1px solid var(--border-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px', fontSize: 22 }}>👤</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.9rem', fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>Welcome Back</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Sign in to your Luminos account</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div>
            <label style={lbl}>Email Address</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" style={inp}
              onFocus={e => e.target.style.borderColor = 'var(--gold)'} onBlur={e => e.target.style.borderColor = 'var(--border)'} required />
          </div>
          <div>
            <label style={lbl}>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" style={inp}
              onFocus={e => e.target.style.borderColor = 'var(--gold)'} onBlur={e => e.target.style.borderColor = 'var(--border)'} required />
          </div>
          {error && <p style={{ color: 'var(--danger)', fontSize: '0.85rem', background: 'rgba(224,90,90,0.08)', border: '1px solid rgba(224,90,90,0.2)', borderRadius: 8, padding: '10px 14px' }}>{error}</p>}
          <button type="submit" disabled={loading} style={{ marginTop: 8, padding: '14px', background: 'linear-gradient(135deg, var(--gold), var(--gold-light))', color: '#0c0c0f', border: 'none', borderRadius: 12, cursor: loading ? 'wait' : 'pointer', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.04em', opacity: loading ? 0.8 : 1, transition: 'transform 0.15s, box-shadow 0.15s' }}
            onMouseOver={e => !loading && (e.currentTarget.style.boxShadow = '0 6px 20px rgba(212,175,55,0.35)')}
            onMouseOut={e => (e.currentTarget.style.boxShadow = 'none')}>
            {loading ? 'Signing In…' : 'Sign In'}
          </button>
        </form>

        <div style={{ marginTop: 28, paddingTop: 24, borderTop: '1px solid var(--border)', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            New to Luminos?{' '}
            <button onClick={() => setCurrentPage('register')} style={{ background: 'none', border: 'none', color: 'var(--gold)', cursor: 'pointer', fontWeight: 600, fontSize: '0.88rem', textDecoration: 'underline', textUnderlineOffset: 3 }}>Create account</button>
          </p>
          <button onClick={() => setCurrentPage('list')} style={{ marginTop: 10, background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer', fontSize: '0.82rem' }}>← Continue as guest</button>
        </div>
      </div>
    </div>
  );
}

export default UserLoginPage;
