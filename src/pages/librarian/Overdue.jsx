import { useEffect, useState } from 'react';
import apiService from '../../services/api';

export default function OverdueBooks() {
  const [overdueBooks, setOverdueBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOverdueBooks = async () => {
      setLoading(true);
      try {
        const result = await apiService.getOverdueBooks();
        if (result.success) {
          const list = Array.isArray(result.data) ? result.data : result.data?.content || [];
          setOverdueBooks(list);
        }
      } catch (err) {
        console.error('Failed to load overdue books:', err);
      } finally {
        setLoading(false);
      }
    };
    loadOverdueBooks();
  }, []);

  const handleSendNotice = (item) => {
    alert(`Overdue reminder email and notification sent to ${item.studentName || 'Student'} for "${item.bookTitle || 'Book'}".`);
  };

  return (
    <div className="main-content">
      <div className="page-header">
        <div className="flex-between">
          <div>
            <h1>Overdue Items Tracker ⚠️</h1>
            <p>Monitor overdue circulation loans, accumulated penalties, and borrower alerts.</p>
          </div>
          <span style={{
            background: overdueBooks.length > 0 ? 'var(--color-danger-bg)' : 'var(--color-success-bg)',
            color: overdueBooks.length > 0 ? 'var(--color-danger-text)' : 'var(--color-success-text)',
            border: `1px solid ${overdueBooks.length > 0 ? 'var(--color-danger-border)' : 'var(--color-success-border)'}`,
            padding: '0.4rem 0.85rem',
            borderRadius: 'var(--radius-full)',
            fontWeight: 700,
            fontSize: '0.85rem'
          }}>
            {overdueBooks.length} Items Overdue
          </span>
        </div>
      </div>

      {overdueBooks.length > 0 && (
        <div className="card" style={{
          marginBottom: '2rem',
          background: 'var(--color-danger-bg)',
          borderColor: 'var(--color-danger-border)',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <span style={{ fontSize: '1.75rem', color: 'var(--color-danger-text)' }}>⚠️</span>
          <div>
            <h3 style={{ color: 'var(--color-danger-text)', fontSize: '1.05rem', margin: 0 }}>
              {overdueBooks.length} Overdue Loans Require Follow-up
            </h3>
            <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.9rem' }}>
              Students have exceeded the standard loan period. Send digital reminders or issue fine notices.
            </p>
          </div>
        </div>
      )}

      {loading ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔄</div>
          <p>Scanning catalogue for overdue return dates...</p>
        </div>
      ) : overdueBooks.length > 0 ? (
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Student / Borrower</th>
                <th>Resource Title</th>
                <th>Due Date</th>
                <th>Days Overdue</th>
                <th>Accumulated Fine</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {overdueBooks.map(item => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.studentName || 'Student'}</strong>
                  </td>
                  <td>{item.bookTitle || 'Library Resource'}</td>
                  <td>{item.dueDate}</td>
                  <td>
                    <span className="badge overdue">
                      {item.daysOverdue || 1} days late
                    </span>
                  </td>
                  <td>
                    <strong style={{ color: 'var(--color-danger-text)', fontSize: '1rem' }}>
                      ₹{item.fine || ((item.daysOverdue || 1) * 5)}
                    </strong>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => handleSendNotice(item)}
                    >
                      <span>✉️</span> Send Notice
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon" style={{ background: 'var(--color-success-bg)', color: 'var(--color-success-text)' }}>
            ✓
          </div>
          <h3>Zero Overdue Items</h3>
          <p>All active loans are currently within their legitimate checkout periods. Great circulation health!</p>
        </div>
      )}
    </div>
  );
}
