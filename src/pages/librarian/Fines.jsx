import { useEffect, useState } from 'react';
import StatusBadge from '../../components/StatusBadge';
import StatCard from '../../components/StatCard';
import apiService from '../../services/api';

export default function LibrarianFines() {
  const [fines, setFines] = useState([]);
  const [totalFines, setTotalFines] = useState(0);
  const [paidFines, setPaidFines] = useState(0);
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
          setTotalFines(total);
          setPaidFines(paid);
        }
      } catch (err) {
        console.error('Failed to load fines:', err);
      } finally {
        setLoading(false);
      }
    };
    loadFines();
  }, []);

  const outstandingFines = totalFines - paidFines;

  return (
    <div className="main-content">
      <div className="page-header">
        <div className="flex-between">
          <div>
            <h1>Circulation Fines & Revenue 💵</h1>
            <p>Institutional oversight of late fees, penalty collections, and student settlement receipts.</p>
          </div>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            {fines.length} fee assessments
          </span>
        </div>
      </div>

      {/* Summary Statistics */}
      <div className="grid grid-3" style={{ marginBottom: '2.5rem' }}>
        <StatCard
          title="Total Assessed Fines"
          value={`₹${totalFines}`}
          icon="📊"
          type="default"
        />
        <StatCard
          title="Collected Revenue"
          value={`₹${paidFines}`}
          icon="✓"
          type="success"
        />
        <StatCard
          title="Outstanding Dues"
          value={`₹${outstandingFines}`}
          icon="⚠️"
          type={outstandingFines > 0 ? 'danger' : 'success'}
        />
      </div>

      {loading ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔄</div>
          <p>Loading fines ledger...</p>
        </div>
      ) : fines.length > 0 ? (
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Resource Title</th>
                <th>Due Date</th>
                <th>Return Date</th>
                <th>Days Late</th>
                <th>Assessed Fine</th>
                <th>Status</th>
                <th>Action</th>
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
                  <td>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() =>
                        alert(
                          `Fine Record #${fine.id}:\nResource: ${fine.bookTitle || 'Book'}\nLate Days: ${fine.lateDays}\nAmount: ₹${fine.fine}\nStatus: ${fine.status}`
                        )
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
          <div className="empty-state-icon" style={{ background: 'var(--color-success-bg)', color: 'var(--color-success-text)' }}>
            ✓
          </div>
          <h3>No Fines Assessed</h3>
          <p>No late returns or penalties recorded in the system.</p>
        </div>
      )}
    </div>
  );
}
