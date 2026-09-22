import { Link, useLocation } from 'react-router-dom';

export default function Sidebar({ role, onLogout }) {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  const getNavLinks = () => {
    switch (role) {
      case 'STUDENT':
        return [
          { label: 'Dashboard', path: '/dashboard', icon: '📊' },
          { label: 'Book Catalogue', path: '/books', icon: '📚' },
          { label: 'My Rentals', path: '/rentals', icon: '📖' },
          { label: 'Fines & Dues', path: '/fines', icon: '💰' },
          { label: 'My Profile', path: '/profile', icon: '👤' }
        ];
      case 'LIBRARIAN':
        return [
          { label: 'Dashboard', path: '/librarian', icon: '📊' },
          { label: 'Book Inventory', path: '/librarian/books', icon: '📚' },
          { label: 'Borrowing Activity', path: '/librarian/borrowings', icon: '🔄' },
          { label: 'Process Returns', path: '/librarian/returns', icon: '📥' },
          { label: 'Overdue Tracker', path: '/librarian/overdue', icon: '⚠️' },
          { label: 'Student Directory', path: '/librarian/members', icon: '👥' },
          { label: 'Fine Management', path: '/librarian/fines', icon: '💵' },
          { label: 'My Profile', path: '/profile', icon: '👤' }
        ];
      case 'ADMIN':
        return [
          { label: 'Dashboard', path: '/admin', icon: '📊' },
          { label: 'Books Control', path: '/admin/books', icon: '📚' },
          { label: 'Manage Users', path: '/admin/users', icon: '👥' },
          { label: 'Manage Librarians', path: '/admin/librarians', icon: '🛡️' },
          { label: 'All Circulation', path: '/admin/rentals', icon: '🔄' },
          { label: 'Fines Ledger', path: '/admin/fines', icon: '💰' },
          { label: 'Reports & Analytics', path: '/admin/reports', icon: '📈' },
          { label: 'System Settings', path: '/admin/settings', icon: '⚙️' }
        ];
      default:
        return [];
    }
  };

  const roleTitle = {
    STUDENT: 'Student Portal',
    LIBRARIAN: 'Librarian Console',
    ADMIN: 'Admin Workspace'
  }[role] || 'Library Workspace';

  return (
    <aside className="sidebar">
      <div>
        <div style={{
          padding: '0.5rem 0.75rem 1rem',
          marginBottom: '0.75rem',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <span style={{
            fontSize: '0.75rem',
            fontWeight: '800',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: 'var(--text-muted)'
          }}>
            {roleTitle}
          </span>
          <span className="user-role" style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem' }}>
            {role}
          </span>
        </div>

        <ul className="sidebar-nav">
          {getNavLinks().map(link => (
            <li key={link.path}>
              <Link to={link.path} className={isActive(link.path)}>
                <span style={{ fontSize: '1.1rem' }}>{link.icon}</span>
                <span>{link.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
        <button className="logout-btn" onClick={onLogout}>
          <span>🚪</span> Sign Out
        </button>
      </div>
    </aside>
  );
}
