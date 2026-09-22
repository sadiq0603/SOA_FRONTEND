import { useEffect, useState } from 'react';
import Modal from '../../components/Modal';
import StatusBadge from '../../components/StatusBadge';
import apiService, { getStoredUser } from '../../services/api';

export default function Returns() {
  const [rentals, setRentals] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRental, setSelectedRental] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadRentals = async () => {
      setLoading(true);
      setError('');

      try {
        const result = await apiService.getAllRentals();
        if (!result.success) {
          setError(result.message || 'Unable to load returns.');
          return;
        }

        const responseData = result.data;
        const rows = Array.isArray(responseData)
          ? responseData
          : responseData?.content || responseData?.data || [];

        setRentals(Array.isArray(rows) ? rows : []);
      } catch (loadError) {
        console.error('Load returns error:', loadError);
        setError(loadError.message || 'Unable to load returns.');
      } finally {
        setLoading(false);
      }
    };
    loadRentals();
  }, []);

  const filteredRentals = rentals.filter(r =>
    String(r.studentName || r.student?.name || r.userName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    String(r.bookTitle || r.book?.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    String(r.id || '').includes(searchQuery)
  );

  const getRentalStatus = (rental) => String(rental.status || '').toLowerCase();

  const handleProcessReturn = async () => {
    if (!selectedRental) return;

    try {
      const storedUser = getStoredUser();
      const userId = selectedRental.userId || selectedRental.studentId || storedUser?.userId || storedUser?.id;

      if (!selectedRental.id || !userId) {
        alert('This rental is missing the information required to process its return.');
        return;
      }

      const result = await apiService.returnBook(selectedRental.id, userId);

      if (!result.success) {
        alert(result.message || 'Unable to process this return.');
        return;
      }

      setRentals(currentRentals => currentRentals.map(rental =>
        rental.id === selectedRental.id
          ? { ...rental, status: 'returned', returnedDate: new Date().toISOString().split('T')[0] }
          : rental
      ));
      setShowModal(false);
      alert('Book returned successfully. Fine calculated and inventory updated.');
    } catch (returnError) {
      console.error('Process return error:', returnError);
      alert(returnError.message || 'Unable to process this return.');
    }
  };

  const activeReturns = filteredRentals.filter(r => getRentalStatus(r) !== 'returned');

  return (
    <div className="main-content">
      <div className="page-header">
        <div className="flex-between">
          <div>
            <h1>Process Book Returns 📥</h1>
            <p>Scan incoming returned items, calculate automated overdue fines, and update stock.</p>
          </div>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            {activeReturns.length} pending returns
          </span>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <div style={{ position: 'relative' }}>
          <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', fontSize: '1rem' }}>
            🔍
          </span>
          <input
            type="text"
            placeholder="Search by Student Name / ID, Book Title, or Loan #..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ width: '100%', paddingLeft: '2.75rem' }}
          />
        </div>
      </div>

      {loading ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔄</div>
          <p>Scanning active loans for pending returns...</p>
        </div>
      ) : error ? (
        <div className="error-message">{error}</div>
      ) : activeReturns.length > 0 ? (
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Student / Borrower</th>
                <th>Resource Title</th>
                <th>Borrow Date</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {activeReturns.map(rental => (
                <tr key={rental.id}>
                  <td>
                    <strong>{rental.studentName || rental.student?.name || rental.userName || 'Student'}</strong>
                  </td>
                  <td>{rental.bookTitle || rental.book?.title || `Book #${rental.bookId || 'unknown'}`}</td>
                  <td>{rental.borrowedDate || rental.borrowDate || 'N/A'}</td>
                  <td>
                    <span style={{ fontWeight: 600 }}>{rental.dueDate || 'N/A'}</span>
                  </td>
                  <td>
                    <StatusBadge status={rental.status} />
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-success btn-sm"
                      onClick={() => {
                        setSelectedRental(rental);
                        setShowModal(true);
                      }}
                    >
                      <span>📥</span> Process Return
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
          <h3>All Active Loans are Clear</h3>
          <p>There are currently no outstanding returns matching your search criteria.</p>
        </div>
      )}

      <div className="card" style={{
        marginTop: '2rem',
        background: 'var(--primary-subtle)',
        borderColor: 'var(--primary-glow)',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '1.25rem'
      }}>
        <span style={{ fontSize: '1.75rem' }}>📋</span>
        <div>
          <h3 style={{ color: 'var(--primary-color)', fontSize: '1rem', marginBottom: '0.5rem' }}>
            Automated Return & Restock Workflow
          </h3>
          <ol style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7 }}>
            <li>Librarian verifies the physical condition of the returned volume.</li>
            <li>System compares the check-in timestamp against the original loan due date.</li>
            <li>If overdue, late fines are automatically computed at ₹5/day and posted to student dues.</li>
            <li>Physical inventory available copies are immediately incremented.</li>
          </ol>
        </div>
      </div>

      <Modal
        isOpen={showModal}
        title="Confirm Book Check-in"
        message={`Confirm check-in for "${selectedRental?.bookTitle || 'Book'}" returned by ${selectedRental?.studentName || 'Student'}? This will increment available stock and compute any overdue charges.`}
        confirmText="Confirm & Check In"
        onClose={() => setShowModal(false)}
        onConfirm={handleProcessReturn}
      />
    </div>
  );
}
