import { useEffect, useState } from 'react';
import StatusBadge from '../../components/StatusBadge';
import apiService from '../../services/api';

export default function Borrowings() {
  const [rentals, setRentals] = useState([]);
  const [filterStatus, setFilterStatus] = useState('All');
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
        console.error('Failed to load borrowings:', err);
      } finally {
        setLoading(false);
      }
    };
    loadRentals();
  }, []);

  const filteredRentals = filterStatus === 'All'
    ? rentals
    : rentals.filter(r => String(r.status).toLowerCase() === filterStatus.toLowerCase().replace(' ', '-'));

  const statusOptions = ['All', 'Active', 'Returned', 'Due Soon', 'Overdue'];

  return (
    <div className="main-content">
      <div className="page-header">
        <div className="flex-between">
          <div>
            <h1>Borrowing & Loan Activity 🔄</h1>
            <p>Live ledger of all active loans, renewals, and returned resources.</p>
          </div>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Total {rentals.length} loan records
          </span>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <label style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-light)', textTransform: 'uppercase', marginBottom: '0.75rem', display: 'block' }}>
          Filter Loans by Status
        </label>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {statusOptions.map(status => (
            <button
              key={status}
              type="button"
              className={filterStatus === status ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'}
              onClick={() => setFilterStatus(status)}
              style={{ borderRadius: 'var(--radius-full)' }}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔄</div>
          <p>Loading circulation activity ledger...</p>
        </div>
      ) : filteredRentals.length > 0 ? (
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Student / Borrower</th>
                <th>Book Title</th>
                <th>Borrowed Date</th>
                <th>Due Date</th>
                <th>Returned Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredRentals.map(rental => (
                <tr key={rental.id}>
                  <td>
                    <strong>{rental.studentName || rental.student?.name || rental.userName || `Student #${rental.userId || rental.studentId}`}</strong>
                  </td>
                  <td>{rental.bookTitle || rental.book?.title || `Book #${rental.bookId}`}</td>
                  <td>{rental.borrowedDate || rental.borrowDate || rental.createdAt || 'N/A'}</td>
                  <td>{rental.dueDate || 'N/A'}</td>
                  <td>{rental.returnedDate || rental.returnDate || '-'}</td>
                  <td>
                    <StatusBadge status={rental.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <p>No loan records match the selected status filter.</p>
        </div>
      )}
    </div>
  );
}
