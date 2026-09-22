import { useEffect, useState } from 'react';
import StatusBadge from '../../components/StatusBadge';
import apiService from '../../services/api';

export default function Members() {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError('');

      const result = await apiService.getStudents();

      if (!result.success) {
        setUsers([]);
        setError(result.message || 'Failed to load student members.');
        return;
      }

      setUsers(Array.isArray(result.data) ? result.data : []);
    } catch (loadError) {
      console.error('Failed to load students:', loadError);
      setUsers([]);
      setError(loadError.message || 'Failed to load student members.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const filteredUsers = users.filter(user => {
    const name = user.name || '';
    const studentId = user.studentId || '';
    const email = user.email || '';
    const search = searchQuery.toLowerCase();

    return (
      name.toLowerCase().includes(search) ||
      studentId.toLowerCase().includes(search) ||
      email.toLowerCase().includes(search)
    );
  });

  return (
    <div className="main-content">
      <div className="page-header">
        <div className="flex-between">
          <div>
            <h1>Student Directory 👥</h1>
            <p>Access registered student accounts, departments, and active library memberships.</p>
          </div>
          <button className="btn btn-primary btn-sm" onClick={loadUsers} disabled={loading}>
            <span>🔄</span> {loading ? 'Refreshing...' : 'Refresh Directory'}
          </button>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <div style={{ position: 'relative' }}>
          <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', fontSize: '1rem' }}>
            🔍
          </span>
          <input
            type="text"
            placeholder="Search by student name, roll number, or institutional email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ width: '100%', paddingLeft: '2.75rem' }}
          />
        </div>
      </div>

      {loading ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔄</div>
          <p>Querying student database...</p>
        </div>
      ) : error ? (
        <div className="error-message" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>{error}</span>
          <button className="btn btn-secondary btn-sm" onClick={loadUsers}>
            Try Again
          </button>
        </div>
      ) : filteredUsers.length > 0 ? (
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Student Name</th>
                <th>Institutional Email</th>
                <th>Department</th>
                <th>Status</th>
                <th>Profile Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user.id}>
                  <td>
                    <code>{user.studentId || 'N/A'}</code>
                  </td>
                  <td>
                    <strong>{user.name || 'N/A'}</strong>
                  </td>
                  <td>{user.email || 'N/A'}</td>
                  <td>
                    <span style={{
                      fontSize: '0.8rem',
                      padding: '0.2rem 0.6rem',
                      borderRadius: 'var(--radius-full)',
                      background: 'var(--primary-subtle)',
                      color: 'var(--primary-color)',
                      fontWeight: 600
                    }}>
                      {user.department || 'General'}
                    </span>
                  </td>
                  <td>
                    <StatusBadge status={user.status || 'active'} />
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() =>
                        alert(
                          `Student Details:\nName: ${user.name || 'N/A'}\nID: ${user.studentId || 'N/A'}\nEmail: ${user.email || 'N/A'}\nDepartment: ${user.department || 'N/A'}`
                        )
                      }
                    >
                      <span>👤</span> View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">👥</div>
          <h3>No student members found</h3>
          <p>No student accounts match the query "{searchQuery}".</p>
        </div>
      )}
    </div>
  );
}