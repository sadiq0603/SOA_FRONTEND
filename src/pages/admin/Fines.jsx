import { useEffect, useState } from 'react';
import StatusBadge from '../../components/StatusBadge';
import StatCard from '../../components/StatCard';
import apiService from '../../services/api';

export default function AdminFines() {
  const [fines, setFines] = useState([]);
  const [stats, setStats] = useState({ total: 0, paid: 0, outstanding: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFines = async () => {
      setLoading(true);
      try {
        const result = await apiService.getAllFines();
        if (result.success) {
          const fineList = Array.isArray(result.data) ? result.data : result.data?.content || [];
          setFines(fineList);
          const total = fineList.reduce((sum, f) => sum + Number(f.fine || 0), 0);
          const paid = fineList.filter(f => String(f.status).toLowerCase() === 'paid').reduce((sum, f) => sum + Number(f.fine || 0), 0);
          setStats({
            total,
            paid,
            outstanding: total - paid
          });
        }
      } catch (err) {
        console.error('Failed to load admin fines:', err);
      } finally {
        setLoading(false);
      }
    };
    loadFines();
  }, []);

  return (
    <div className="main-content">
      <div className="page-header">
        <div className="flex-between">
          <div>
            <h1>Financial Dues & Penalty Ledger 💰</h1>
            <p>Institutional audit trail of all late fees, payments processed, and outstanding receivables.</p>
          </div>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            {fines.length} penalty entries
          </span>
        </div>
      </div>

      {/* SUMMARY STATS */}
      <div className="grid grid-3" style={{ marginBottom: '2.5rem' }}>
        <StatCard
          title="Total Penalties Assessed"
          value={`₹${stats.total.toLocaleString()}`}
          icon="📊"
          type="default"
        />
        <StatCard
          title="Total Revenue Collected"
          value={`₹${stats.paid.toLocaleString()}`}
          icon="✓"
          type="success"
        />
        <StatCard
          title="Uncollected Dues"
          value={`₹${stats.outstanding.toLocaleString()}`}
          icon="⚠️"
          type={stats.outstanding > 0 ? "danger" : "success"}
        />
      </div>

      {loading ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔄</div>
          <p>Compiling institutional revenue statement...</p>
        </div>
      ) : fines.length > 0 ? (
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Resource Title</th>
                <th>Due Date</th>
                <th>Return Date</th>
                <th>Late Days</th>
                <th>Penalty Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {fines.map(fine => (
                <tr key={fine.id}>
                  <td>
                    <strong>{fine.bookTitle || `Book #${fine.bookId || fine.id}`}</strong>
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
          <h3>Zero Uncollected Penalties</h3>
          <p>No late returns or pending fines registered across the institution.</p>
        </div>
      )}
    </div>
  );
}
