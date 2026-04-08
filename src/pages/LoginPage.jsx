import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { validateLoginForm } from '../utils/validators';
import PasswordInput from '../components/PasswordInput';
import DarkModeToggle from '../components/DarkModeToggle';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    if (serverError) setServerError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError('');

    // Client-side validation
    const { valid, errors: fieldErrors } = validateLoginForm(form);
    if (!valid) {
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);
    try {
      await login(form.email.trim(), form.password);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        'Terjadi kesalahan. Silakan coba lagi.';
      setServerError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <DarkModeToggle />

      <div className="auth-card">
        {/* Brand */}
        <div className="auth-brand">
          <div className="auth-brand-icon">🔐</div>
          <h1>Selamat Datang</h1>
          <p>Masuk ke akun Anda untuk melanjutkan</p>
        </div>

        {/* Server error */}
        {serverError && (
          <div className="alert alert-error" role="alert">
            <span>⚠️</span>
            <span>{serverError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {/* Email */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              className={`form-input${errors.email ? ' error' : ''}`}
              value={form.email}
              onChange={handleChange}
              placeholder="contoh@email.com"
              autoComplete="email"
              autoFocus
            />
            {errors.email && (
              <p className="form-error">
                <span>⚠</span> {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password-input" className="form-label">Password</label>
            <PasswordInput
              id="password-input"
              value={form.password}
              onChange={(e) => handleChange({ target: { name: 'password', value: e.target.value } })}
              error={errors.password}
              placeholder="Minimal 6 karakter"
            />
            {errors.password && (
              <p className="form-error">
                <span>⚠</span> {errors.password}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            id="login-btn"
            type="submit"
            className="btn-primary"
            disabled={loading}
          >
            <span className="btn-content">
              {loading && <span className="spinner" />}
              {loading ? 'Sedang Masuk...' : 'Masuk'}
            </span>
          </button>
        </form>

        <div className="divider">Demo credentials</div>

        {/* Demo hint */}
        <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          <span style={{ background: 'var(--accent-light)', padding: '0.3rem 0.75rem', borderRadius: '8px', fontFamily: 'monospace' }}>
            demo@example.com
          </span>
          {' '}&nbsp;{' '}
          <span style={{ background: 'var(--accent-light)', padding: '0.3rem 0.75rem', borderRadius: '8px', fontFamily: 'monospace' }}>
            password123
          </span>
        </div>
      </div>
    </div>
  );
}
