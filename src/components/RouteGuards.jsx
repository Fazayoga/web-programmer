import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Show spinner while session is being verified
function AuthLoading() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg)',
    }}>
      <div style={{ textAlign: 'center' }}>
        <div className="spinner" style={{ width: 36, height: 36, borderWidth: 3, margin: '0 auto 1rem' }} />
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Memverifikasi sesi...</p>
      </div>
    </div>
  );
}

/** Redirects to /dashboard if already logged in */
export function PublicRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <AuthLoading />;
  if (user) return <Navigate to="/dashboard" replace />;
  return children;
}

/** Redirects to / if NOT logged in */
export function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <AuthLoading />;
  if (!user) return <Navigate to="/" replace />;
  return children;
}
