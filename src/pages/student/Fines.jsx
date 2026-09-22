import { useEffect, useState } from 'react';
import StatusBadge from '../../components/StatusBadge';
import StatCard from '../../components/StatCard';
import apiService from '../../services/api';

export default function Fines({ user }) {
  const [fines, setFines] = useState([]);
  const [totalFine, setTotalFine] = useState(0);
  const [paidFine, setPaidFine] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFines = async () => {
      if (!user?.id) return;
      try {
        setLoading(true);
        const result = await apiService.getFines(user.id);
        if (result.success) {
          const fineList = Array.isArray(result.data) ? result.data : [];
          setFines(fineList);
          const total = fineList.reduce((sum, f) => sum + Number(f.fine || 0), 0);
          const paid = fineList.filter(f => String(f.status).toLowerCase() === 'paid').reduce((sum, f) => sum + Number(f.fine || 0), 0);
          setTotalFine(total);
          setPaidFine(paid);
        }
      } catch (err) {
        console.error('Failed to load fines:', err);
      } finally {
        setLoading(false);
      }
    };
    loadFines();
  }, [user?.id]);

  const outstandingFine = totalFine - paidFine;

  return (
    <div className="main-content">
      <div className="page-header">
        <h1>Fines & Dues Management 💰</h1>
        <p>Automated late fee tracking and settlement statement for university loans.</p>
      </div>

      {/* Summary Statistics */}
      <div className="grid grid-3" style={{ marginBottom: '2.5rem' }}>
        <StatCard
          title="Total Incurred Fines"
          value={`₹${totalFine}`}
          icon="📊"
          type="default"
        />
        <StatCard
          title="Paid & Cleared"
          value={`₹${paidFine}`}
          icon="✓"
          type="success"
        />
        <StatCard
          title="Outstanding Balance"
          value={`₹${outstandingFine}`}
          icon="⚠️"
          type={outstandingFine > 0 ? 'danger' : 'success'}
        />
      </div>

      {/* Fine Details Table */}
      <div className="card">
        <div className="flex-between" style={{ marginBottom: '1.25rem' }}>
          <h2 className="section-title" style={{ margin: 0 }}>Fine Breakdown & History</h2>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            {fines.length} penalty records
          </span>
        </div>

        {loading ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔄</div>
            <p>Loading fine ledger...</p>
          </div>
        ) : fines.length > 0 ? (
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Book Title</th>
                  <th>Due Date</th>
                  <th>Returned Date</th>
                  <th>Overdue Days</th>
                  <th>Penalty Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {fines.map(fine => (
                  <tr key={fine.id}>
                    <td>
                      <strong>{fine.bookTitle || 'N/A'}</strong>
                    </td>
                    <td>{fine.dueDate || 'N/A'}</td>
                    <td>{fine.returnDate || <span style={{ color: 'var(--color-danger-text)' }}>Not Returned</span>}</td>
                    <td>
                      <span style={{ fontWeight: 600 }}>{fine.lateDays || 0} days</span>
                    </td>
                    <td>
                      <strong style={{ color: 'var(--primary-color)' }}>₹{fine.fine}</strong>
                    </td>
                    <td>
                      <StatusBadge status={fine.status} />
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
            <h3>Account in Good Standing!</h3>
            <p>You have zero outstanding overdue penalties. Keep returning books on time to maintain full borrowing privileges.</p>
          </div>
        )}
      </div>

      {/* Information Alert */}
      <div className="card" style={{
        marginTop: '2rem',
        background: 'var(--color-warning-bg)',
        borderColor: 'var(--color-warning-border)',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '1rem'
      }}>
        <span style={{ fontSize: '1.5rem', color: 'var(--color-warning-text)' }}>ℹ️</span>
        <div>
          <h3 style={{ color: 'var(--color-warning-text)', fontSize: '1rem', marginBottom: '0.35rem' }}>
            Library Overdue Policy
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0, lineHeight: 1.6 }}>
            Fines are automatically assessed at ₹5 per day for overdue materials past their specified due date.
            Unpaid balances exceeding ₹100 may temporarily restrict new book reservations. Fines can be cleared at the campus circulation desk.
          </p>
        </div>
      </div>
    </div>
  );
}
