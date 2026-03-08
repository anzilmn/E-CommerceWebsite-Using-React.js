import React, { useState } from 'react';

const inp = { width: '100%', padding: '13px 16px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text)', fontSize: '0.95rem', outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box' };
const lbl = { display: 'block', marginBottom: 8, fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' };

function RegisterPage({ onRegister, setCurrentPage }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.email || !form.password) { setError('Please fill in all fields.'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 400));
    const ok = onRegister(form);
    setLoading(false);
    if (ok) { alert('Account created! Please sign in.'); setCurrentPage('user-login'); }
    else setError('An account with this email already exists.');
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 70px)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--obsidian)', padding: 20 }}>
      <div className="anim-fadeup" style={{ width: '100%', maxWidth: 440, padding: '52px 44px', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 20, boxShadow: '0 24px 80px rgba(0,0,0,0.7)' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--gold-dim)', border: '1px solid var(--border-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px', fontSize: 22 }}>✨</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.9rem', fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>Join Luminos</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Create your premium account today</p>
        </div>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {[['name', 'Full Name', 'text', 'John Doe'], ['email', 'Email Address', 'email', 'you@email.com'], ['password', 'Password', 'password', '6+ characters']].map(([key, label, type, ph]) => (
            <div key={key}>
              <label style={lbl}>{label}</label>
              <input type={type} name={key} value={form[key]} onChange={handleChange} placeholder={ph} style={inp}
                onFocus={e => e.target.style.borderColor = 'var(--gold)'} onBlur={e => e.target.style.borderColor = 'var(--border)'} required />
            </div>
          ))}
          {error && <p style={{ color: 'var(--danger)', fontSize: '0.85rem', background: 'rgba(224,90,90,0.08)', border: '1px solid rgba(224,90,90,0.2)', borderRadius: 8, padding: '10px 14px' }}>{error}</p>}
          <button type="submit" disabled={loading} style={{ marginTop: 8, padding: '14px', background: 'linear-gradient(135deg, var(--gold), var(--gold-light))', color: '#0c0c0f', border: 'none', borderRadius: 12, cursor: loading ? 'wait' : 'pointer', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.04em', opacity: loading ? 0.8 : 1 }}>
            {loading ? 'Creating Account…' : 'Create Account'}
          </button>
        </form>
        <div style={{ marginTop: 28, paddingTop: 24, borderTop: '1px solid var(--border)', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            Already have an account?{' '}
            <button onClick={() => setCurrentPage('user-login')} style={{ background: 'none', border: 'none', color: 'var(--gold)', cursor: 'pointer', fontWeight: 600, fontSize: '0.88rem', textDecoration: 'underline', textUnderlineOffset: 3 }}>Sign in</button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
