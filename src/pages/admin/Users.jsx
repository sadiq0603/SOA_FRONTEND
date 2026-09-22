import { useEffect, useState } from 'react';
import StatusBadge from '../../components/StatusBadge';
import apiService from '../../services/api';

export default function AdminUsers() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadStudents = async () => {
    try {
      setLoading(true);
      setError('');
      const result = await apiService.getStudents();
      if (result?.success) {
        setStudents(Array.isArray(result.data) ? result.data : []);
      } else {
        setStudents([]);
        setError(result?.message || 'Failed to load students');
      }
    } catch (err) {
      console.error('Load students error:', err);
      setStudents([]);
      setError(err.message || 'Failed to load students');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const filteredStudents = students.filter((student) => {
    const searchText = search.toLowerCase();
    return (
      (student.name || '').toLowerCase().includes(searchText) ||
      (student.email || '').toLowerCase().includes(searchText) ||
      (student.studentId || '').toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="main-content">
      <div className="page-header">
        <div className="flex-between">
          <div>
            <h1>Student & Member Administration 👥</h1>
            <p>Institutional oversight of all student accounts, active privileges, and identities.</p>
          </div>
          <button className="btn btn-primary btn-sm" onClick={loadStudents} disabled={loading}>
            <span>🔄</span> {loading ? 'Refreshing...' : 'Refresh Records'}
          </button>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="flex-between">
          <div style={{ position: 'relative', flex: 1 }}>
            <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', fontSize: '1rem' }}>
              🔍
            </span>
            <input
              type="text"
              placeholder="Search by student name, email, or institutional ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: '100%', paddingLeft: '2.75rem' }}
            />
          </div>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            {filteredStudents.length} of {students.length} students
          </span>
        </div>
      </div>

      {loading ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔄</div>
          <p>Querying student directory...</p>
        </div>
      ) : error ? (
        <div className="error-message" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>{error}</span>
          <button className="btn btn-secondary btn-sm" onClick={loadStudents}>
            Retry
          </button>
        </div>
      ) : filteredStudents.length > 0 ? (
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>System ID</th>
                <th>Student Name</th>
                <th>Institutional Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id || student.userId || student.email}>
                  <td>
                    <code>{student.studentId || student.id || student.userId || '-'}</code>
                  </td>
                  <td>
                    <strong>{student.name || student.fullName || 'Student'}</strong>
                  </td>
                  <td>{student.email || '-'}</td>
                  <td>
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '0.2rem 0.5rem',
                      borderRadius: 'var(--radius-full)',
                      background: 'var(--primary-subtle)',
                      color: 'var(--primary-color)'
                    }}>
                      {student.role || 'STUDENT'}
                    </span>
                  </td>
                  <td>
                    <StatusBadge status={student.status || 'ACTIVE'} />
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() =>
                        alert(`Student Account:\nName: ${student.name || 'N/A'}\nEmail: ${student.email || 'N/A'}\nID: ${student.studentId || student.id || 'N/A'}`)
                      }
                    >
                      Inspect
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
          <h3>No students match search</h3>
          <p>No student records found matching "{search}".</p>
        </div>
      )}
    </div>
  );
}