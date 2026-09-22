import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import apiService from '../services/api';

export default function Login({ onLogin }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');

    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }

    setLoading(true);

    try {
      const result = await apiService.loginUser(email.trim(), password);

      if (!result.success) {
        setError(result.message || 'Invalid email or password.');
        return;
      }

      const user = result.user;

      if (!user) {
        setError('Login succeeded, but user information was not received.');
        return;
      }

      onLogin(user);

      const redirects = {
        STUDENT: '/dashboard',
        LIBRARIAN: '/librarian',
        ADMIN: '/admin'
      };

      navigate(redirects[user.role] || '/');
    } catch (error) {
      console.error('Login error:', error);
      setError(error.message || 'Unable to connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bibliotech-auth-page">
      <div className="bibliotech-auth-layout">
        <div className="bibliotech-auth-illustration">
          <div className="illustration-backdrop" />

          <button className="back-link-btn" onClick={() => navigate('/')}>
            ← Back to home
          </button>

          <div className="brand-inline">
            <div className="brand-icon">📚</div>
            <span>Bibliotech</span>
          </div>

          <h2>
            Your Library,
            <span>In Reach.</span>
          </h2>

          <p>
            Access 12,400+ books, track activity, and never miss a due date.
          </p>

          <div className="auth-benefits" aria-label="Platform benefits">
            <span>Secure account access</span>
            <span>Clear loan tracking</span>
            <span>Role-specific workspaces</span>
          </div>
        </div>

        <div className="bibliotech-auth-card-wrap">
          <div className="bibliotech-auth-card dark-card">
            <h1>Sign In to Bibliotech</h1>
            <p className="subheading">Enter your credentials to access your portal</p>

            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex.vance@academic.edu"
                  autoComplete="email"
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  disabled={loading}
                />
              </div>

              <div className="form-check-inline">
                <input
                  type="checkbox"
                  id="remember"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <label htmlFor="remember">Remember me</label>
              </div>

              <button type="submit" className="auth-submit" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            <div className="auth-footer">
              <span>New student or faculty member?</span>
              <Link to="/register">Create an account</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
