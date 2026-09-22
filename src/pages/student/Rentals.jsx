import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../../components/StatCard';
import StatusBadge from '../../components/StatusBadge';
import apiService from '../../services/api';

export default function Rentals({ user }) {
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [returningId, setReturningId] = useState(null);
  const [error, setError] = useState('');
  const [filterTab, setFilterTab] = useState('ALL');

  const DAILY_RENTAL_CHARGE = 5;

  const loadRentals = async () => {
    try {
      setLoading(true);
      setError('');

      const result = await apiService.getRentalsByUserId(user.id);
      let rentalList = [];

      if (Array.isArray(result)) {
        rentalList = result;
      } else if (Array.isArray(result?.data)) {
        rentalList = result.data;
      } else if (Array.isArray(result?.content)) {
        rentalList = result.content;
      }

      setRentals(rentalList);
    } catch (err) {
      console.error('Load rentals error:', err);
      setError(err.message || 'Failed to load rentals');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.id) {
      loadRentals();
    }
  }, [user?.id]);

  const getDate = (date) => {
    if (!date) return null;
    return new Date(date);
  };

  const calculateDays = (rental) => {
    const startDate = getDate(
      rental.borrowDate ||
      rental.issueDate ||
      rental.borrowedDate ||
      rental.createdAt
    );
    const endDate = getDate(rental.returnDate || rental.returnedDate) || new Date();
    if (!startDate) return 0;
    const difference = endDate.getTime() - startDate.getTime();
    const days = Math.ceil(difference / (1000 * 60 * 60 * 24));
    return Math.max(1, days);
  };

  const calculateAmount = (rental) => {
    const days = calculateDays(rental);
    return days * DAILY_RENTAL_CHARGE;
  };

  const getStatus = (rental) => {
    return String(rental.status || '').toUpperCase();
  };

  const handleReturn = async (rental) => {
    try {
      const confirmed = window.confirm(
        `Return "${rental.bookTitle || `Book #${rental.bookId}`}"?`
      );
      if (!confirmed) return;

      if (!user?.id) {
        alert('User session not found. Please login again.');
        return;
      }

      setReturningId(rental.id);
      setError('');

      const result = await apiService.returnBook(rental.id, user.id);
      if (result?.success === false) {
        throw new Error(result.message || 'Failed to return book');
      }

      alert('Book returned successfully!');
      await loadRentals();
    } catch (err) {
      console.error('Return book error:', err);
      setError(err.message || 'Failed to return book');
      alert(err.message || 'Failed to return book');
    } finally {
      setReturningId(null);
    }
  };

  const activeRentals = rentals.filter((rental) => getStatus(rental) !== 'RETURNED');
  const returnedRentals = rentals.filter((rental) => getStatus(rental) === 'RETURNED');
  const currentCharges = activeRentals.reduce((total, rental) => total + calculateAmount(rental), 0);

  const displayedRentals = filterTab === 'ACTIVE'
    ? activeRentals
    : filterTab === 'RETURNED'
    ? returnedRentals
    : rentals;

  if (loading) {
    return (
      <div className="main-content">
        <div className="empty-state">
          <div className="empty-state-icon">🔄</div>
          <p>Fetching your loan statements & rentals...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="page-header">
        <div className="flex-between">
          <div>
            <h1>My Book Rentals 📖</h1>
            <p>Track active borrowings, rental durations, and automated return processing.</p>
          </div>
          <Link to="/books" className="btn btn-primary btn-sm">
            <span>➕</span> Borrow New Title
          </Link>
        </div>
      </div>

      {error && (
        <div className="error-message">
          <span>⚠️</span> {error}
        </div>
      )}

      {/* SUMMARY STATS */}
      <div className="grid grid-3" style={{ marginBottom: '2.5rem' }}>
        <StatCard
          title="Active Loans"
          value={activeRentals.length}
          icon="📦"
          type="info"
        />
        <StatCard
          title="Completed Returns"
          value={returnedRentals.length}
          icon="✓"
          type="success"
        />
        <StatCard
          title="Accumulated Charges"
          value={`₹${currentCharges}`}
          icon="💰"
          type={currentCharges > 0 ? 'warning' : 'default'}
        />
      </div>

      {/* TABS & FILTER BAR */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.75rem' }}>
        <button
          type="button"
          className={filterTab === 'ALL' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'}
          onClick={() => setFilterTab('ALL')}
        >
          All Rentals ({rentals.length})
        </button>
        <button
          type="button"
          className={filterTab === 'ACTIVE' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'}
          onClick={() => setFilterTab('ACTIVE')}
        >
          Active Loans ({activeRentals.length})
        </button>
        <button
          type="button"
          className={filterTab === 'RETURNED' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'}
          onClick={() => setFilterTab('RETURNED')}
        >
          Returned ({returnedRentals.length})
        </button>
      </div>

      {displayedRentals.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📚</div>
          <h2>No rentals in this category</h2>
          <p>Any books you borrow will appear in this ledger with real-time fee calculations.</p>
          <Link to="/books" className="btn btn-primary btn-sm">
            Browse Catalogue
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {displayedRentals.map((rental) => {
            const days = calculateDays(rental);
            const amount = calculateAmount(rental);
            const status = getStatus(rental);
            const isReturning = returningId === rental.id;
            const isReturned = status === 'RETURNED';

            return (
              <div className="card" key={rental.id} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="flex-between">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
                      <h2 style={{ fontSize: '1.3rem', margin: 0 }}>
                        {rental.bookTitle || rental.book?.title || rental.title || `Book #${rental.bookId}`}
                      </h2>
                      <StatusBadge status={rental.status} />
                    </div>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-light)' }}>
                      Author: <strong>{rental.bookAuthor || rental.book?.author || rental.author || 'Academic Collection'}</strong> • Loan ID: #{rental.id}
                    </p>
                  </div>

                  {!isReturned && (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleReturn(rental)}
                      disabled={isReturning}
                    >
                      <span>📥</span>
                      {isReturning ? 'Processing Return...' : 'Return Book'}
                    </button>
                  )}
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                  gap: '1rem',
                  padding: '1rem',
                  background: 'var(--bg-surface-hover)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-light)'
                }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block' }}>
                      Borrowed Date
                    </span>
                    <strong style={{ color: 'var(--text-primary)', fontSize: '0.925rem' }}>
                      📅 {rental.borrowDate || rental.borrowedDate || rental.createdAt || 'N/A'}
                    </strong>
                  </div>

                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block' }}>
                      Due Date
                    </span>
                    <strong style={{ color: 'var(--text-primary)', fontSize: '0.925rem' }}>
                      ⏰ {rental.dueDate || 'Standard 14 Days'}
                    </strong>
                  </div>

                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block' }}>
                      Days on Loan
                    </span>
                    <strong style={{ color: 'var(--text-primary)', fontSize: '0.925rem' }}>
                      ⏳ {days} {days === 1 ? 'day' : 'days'}
                    </strong>
                  </div>

                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block' }}>
                      Current Charge
                    </span>
                    <strong style={{ color: 'var(--primary-color)', fontSize: '1rem' }}>
                      ₹{amount} <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>(₹{DAILY_RENTAL_CHARGE}/d)</span>
                    </strong>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}