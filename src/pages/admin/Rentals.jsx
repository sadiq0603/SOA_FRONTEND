import { useEffect, useState } from 'react';
import StatCard from '../../components/StatCard';
import StatusBadge from '../../components/StatusBadge';
import apiService from '../../services/api';

export default function AdminRentals() {
  const [rentals, setRentals] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRentals = async () => {
      setLoading(true);
      try {
        const result = await apiService.getAllRentals();
        if (result.success) {
          const list = Array.isArray(result.data) ? result.data : result.data?.content || [];
          setRentals(list);
        }
      } catch (err) {
        console.error('Failed to load rentals:', err);
      } finally {
        setLoading(false);
      }
    };
    loadRentals();
  }, []);

  const getStatusKey = (r) => String(r.status || '').toLowerCase();

  const stats = {
    active: rentals.filter(r => getStatusKey(r) === 'active' || getStatusKey(r) === 'borrowed').length,
    overdue: rentals.filter(r => getStatusKey(r) === 'overdue').length,
    returned: rentals.filter(r => getStatusKey(r) === 'returned').length
  };

  const filteredRentals = rentals.filter(r => {
    const query = search.toLowerCase();
    const student = String(r.studentName || r.student?.name || r.userName || '').toLowerCase();
    const book = String(r.bookTitle || r.book?.title || '').toLowerCase();
    return student.includes(query) || book.includes(query);
  });

  return (
    <div className="main-content">
      <div className="page-header">
        <div className="flex-between">
          <div>
            <h1>Circulation Master Ledger 📋</h1>
            <p>System-wide tracking of physical book loans, return verifications, and borrowing patterns.</p>
          </div>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            {rentals.length} Total Circulation Records
          </span>
        </div>
      </div>

      {/* SUMMARY STATS */}
      <div className="grid grid-3" style={{ marginBottom: '2.5rem' }}>
        <StatCard
          title="Active Loans"
          value={stats.active}
          icon="📦"
          type="info"
        />
        <StatCard
          title="Overdue Items"
          value={stats.overdue}
          icon="⚠️"
          type={stats.overdue > 0 ? "danger" : "default"}
        />
        <StatCard
          title="Returned to Stock"
          value={stats.returned}
          icon="✓"
          type="success"
        />
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <div style={{ position: 'relative' }}>
          <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', fontSize: '1rem' }}>
            🔍
          </span>
          <input
            type="text"
            placeholder="Filter circulation records by student name or book title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', paddingLeft: '2.75rem' }}
          />
        </div>
      </div>

      {loading ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔄</div>
          <p>Loading circulation database...</p>
        </div>
      ) : filteredRentals.length > 0 ? (
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Student / Borrower</th>
                <th>Resource Title</th>
                <th>Borrowed Date</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredRentals.map(rental => (
                <tr key={rental.id}>
                  <td>
                    <strong>{rental.studentName || rental.student?.name || rental.userName || `Student #${rental.userId || rental.studentId}`}</strong>
                  </td>
                  <td>{rental.bookTitle || rental.book?.title || `Book #${rental.bookId}`}</td>
                  <td>{rental.borrowedDate || rental.borrowDate || 'N/A'}</td>
                  <td>{rental.dueDate || 'N/A'}</td>
                  <td>
                    <StatusBadge status={rental.status} />
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => alert(`Loan Record #${rental.id}:\nBorrower: ${rental.studentName || 'Student'}\nBook: ${rental.bookTitle || 'Book'}\nDue: ${rental.dueDate}\nStatus: ${rental.status}`)}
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
          <div className="empty-state-icon">📋</div>
          <h3>No circulation records found</h3>
          <p>No transactions match "{search}".</p>
        </div>
      )}
    </div>
  );
}
