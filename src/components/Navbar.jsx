import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import '../styles/navbar.css';

export default function Navbar({ user, onLogout, theme, onToggleTheme }) {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const getDashboardPath = () => {
    if (!user) return '/';
    if (user.role === 'ADMIN') return '/admin';
    if (user.role === 'LIBRARIAN') return '/librarian';
    return '/dashboard';
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to={getDashboardPath()}>
          <span className="navbar-logo-mark" aria-hidden="true">📖</span>
          <span>Bibliotech</span>
        </Link>
      </div>

      <button
        className="menu-toggle"
        type="button"
        aria-label="Toggle navigation"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        ☰
      </button>

      <ul className={`navbar-nav ${sidebarOpen ? 'show' : ''}`}>
        <li>
          <Link to="/" onClick={() => setSidebarOpen(false)}>Home</Link>
        </li>
        <li>
          <Link to="/books" onClick={() => setSidebarOpen(false)}>Catalogue</Link>
        </li>
        {!user && (
          <>
            <li><a href="/#features" onClick={() => setSidebarOpen(false)}>Features</a></li>
            <li><a href="/#about" onClick={() => setSidebarOpen(false)}>About</a></li>
          </>
        )}
      </ul>

      <div className="navbar-auth">
        {user ? (
          <>
            <div className="user-info">
              <span style={{ fontSize: '1rem' }}>👤</span>
              <span>{user.name || user.email}</span>
              <span className="user-role">{user.role}</span>
            </div>
            <button
              className="theme-toggle"
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              <span aria-hidden="true">{theme === 'light' ? '🌙' : '☀️'}</span>
              <span className="theme-toggle-label">{theme === 'light' ? 'Dark' : 'Light'}</span>
            </button>
            <button className="btn btn-danger btn-sm" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <button
              className="theme-toggle"
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              <span aria-hidden="true">{theme === 'light' ? '🌙' : '☀️'}</span>
              <span className="theme-toggle-label">{theme === 'light' ? 'Dark' : 'Light'}</span>
            </button>
            <Link to="/login" className="btn btn-primary-outline btn-sm">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary btn-sm">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
