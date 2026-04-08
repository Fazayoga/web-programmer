import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DarkModeToggle from '../components/DarkModeToggle';
import { useState } from 'react';

function getInitials(name = '') {
  return name
    .split(' ')
    .slice(0, 2)
    .map(w => w[0]?.toUpperCase())
    .join('');
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: '2-digit', month: 'long', year: 'numeric',
  });
}

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await logout();
      navigate('/', { replace: true });
    } catch {
      setLoggingOut(false);
    }
  }

  const stats = [
    { icon: '👤', label: 'Status Akun', value: 'Aktif' },
    { icon: '🛡️', label: 'Auth Method', value: 'JWT Cookie' },
    { icon: '🔒', label: 'Sesi', value: '7 Hari' },
    { icon: '⚡', label: 'Rate Limit', value: '5 / Menit' },
  ];

  return (
    <div className="dashboard-page">
      {/* Navbar */}
      <nav className="dashboard-nav">
        <div className="dashboard-brand">
          🔐 <span>AuthApp</span>
        </div>

        <div className="dashboard-nav-right">
          <DarkModeToggle />

          <div className="dashboard-user-pill">
            <div className="avatar">{getInitials(user?.name)}</div>
            <span>{user?.name}</span>
          </div>

          <button
            id="logout-btn"
            className="btn-logout"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            {loggingOut ? '⏳' : '🚪'} {loggingOut ? 'Keluar...' : 'Logout'}
          </button>
        </div>
      </nav>

      {/* Body */}
      <main className="dashboard-body">
        <div className="dashboard-welcome">
          <h2>Halo, {user?.name?.split(' ')[0]}! 👋</h2>
          <p>Anda berhasil login. Selamat datang di dashboard.</p>
        </div>

        {/* Stat cards */}
        <div className="dashboard-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat-card">
              <div className="stat-icon">{s.icon}</div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
            </div>
          ))}
        </div>

        {/* User info card */}
        <div className="info-card">
          <h3>Informasi Akun</h3>

          <div className="info-row">
            <span className="info-key">Nama</span>
            <span className="info-val">{user?.name || '—'}</span>
          </div>
          <div className="info-row">
            <span className="info-key">Email</span>
            <span className="info-val">{user?.email || '—'}</span>
          </div>
          <div className="info-row">
            <span className="info-key">ID Pengguna</span>
            <span className="info-val">#{user?.id || '—'}</span>
          </div>
          <div className="info-row">
            <span className="info-key">Terdaftar Sejak</span>
            <span className="info-val">{formatDate(user?.created_at)}</span>
          </div>
          <div className="info-row">
            <span className="info-key">Status</span>
            <span className="info-val">
              <span className="badge-success">
                ✅ Terverifikasi
              </span>
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
