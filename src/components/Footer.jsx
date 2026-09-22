import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer" style={{
      background: 'var(--footer-bg)',
      color: 'var(--footer-text)',
      padding: '3.5rem 2rem 2rem',
      borderTop: '1px solid var(--border-color)',
      marginTop: 'auto'
    }}>
      <div className="footer-content" style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '2.5rem'
      }}>
        <div className="footer-section">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
            <span style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--accent-color) 100%)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '800'
            }}>📖</span>
            <h3 style={{ margin: 0, color: 'var(--footer-heading)', fontSize: '1.25rem', fontFamily: 'var(--font-display)' }}>
              Bibliotech
            </h3>
          </div>
          <p style={{ color: 'var(--footer-text)', fontSize: '0.9rem', lineHeight: '1.6' }}>
            Modern Academic Resource & Circulation Management Architecture. Built for students, librarians, and institutions.
          </p>
        </div>

        <div className="footer-section">
          <h4 style={{ color: 'var(--footer-heading)', fontSize: '0.95rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Quick Navigation
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', padding: 0 }}>
            <li><Link to="/" style={{ color: 'var(--footer-text)', fontSize: '0.9rem' }}>Home</Link></li>
            <li><Link to="/books" style={{ color: 'var(--footer-text)', fontSize: '0.9rem' }}>Book Catalogue</Link></li>
            <li><Link to="/login" style={{ color: 'var(--footer-text)', fontSize: '0.9rem' }}>Member Sign In</Link></li>
            <li><Link to="/register" style={{ color: 'var(--footer-text)', fontSize: '0.9rem' }}>Create Account</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 style={{ color: 'var(--footer-heading)', fontSize: '0.95rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Architecture
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', padding: 0 }}>
            <li style={{ color: 'var(--footer-text)', fontSize: '0.9rem' }}>⚡ Spring Cloud Gateway</li>
            <li style={{ color: 'var(--footer-text)', fontSize: '0.9rem' }}>🔍 Eureka Service Registry</li>
            <li style={{ color: 'var(--footer-text)', fontSize: '0.9rem' }}>📚 Microservice Catalog</li>
            <li style={{ color: 'var(--footer-text)', fontSize: '0.9rem' }}>💳 Fine & Rental Engine</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 style={{ color: 'var(--footer-heading)', fontSize: '0.95rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Campus Platform
          </h4>
          <p style={{ color: 'var(--footer-text)', fontSize: '0.875rem', lineHeight: '1.6', marginBottom: '1rem' }}>
            Real-time book availability and inventory tracking across all university departments.
          </p>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <span className="badge active" style={{ fontSize: '0.7rem' }}>API Online</span>
            <span className="badge available" style={{ fontSize: '0.7rem' }}>v2.4 LTS</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom" style={{
        maxWidth: '1200px',
        margin: '3rem auto 0',
        paddingTop: '1.75rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '1rem',
        color: 'var(--footer-text)',
        fontSize: '0.85rem'
      }}>
        <p>&copy; 2026 Bibliotech Platform. All rights reserved.</p>
        <p>Enterprise Academic Circulation Platform</p>
      </div>
    </footer>
  );
}
