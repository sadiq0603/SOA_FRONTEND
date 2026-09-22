import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../../components/StatCard';
import StatusBadge from '../../components/StatusBadge';
import apiService from '../../services/api';

export default function StudentDashboard({ user }) {
  const [rentals, setRentals] = useState([]);
  const [stats, setStats] = useState({
    availableBooks: 0,
    activeRentals: 0,
    dueSoon: 0,
    outstandingFine: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) {
      return;
    }

    const loadData = async () => {
      try {
        setLoading(true);

        const [
          booksResult,
          rentalsResult,
          finesResult
        ] = await Promise.all([
          apiService.getBooks(),
          apiService.getRentals(user.id),
          apiService.getFines(user.id)
        ]);

        const books = booksResult.success ? booksResult.data : [];
        const userRentals = rentalsResult.success ? rentalsResult.data : [];
        const fines = finesResult.success ? finesResult.data : [];

        const availableBooks = books.reduce(
          (sum, book) => sum + Number(book.availableCopies || 0),
          0
        );

        const activeRentals = userRentals.filter(
          rental => String(rental.status).toLowerCase() !== 'returned'
        );

        const dueSoon = activeRentals.filter(rental => {
          if (!rental.dueDate) return false;
          const dueDate = new Date(rental.dueDate);
          const today = new Date();
          const difference = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
          return difference >= 0 && difference <= 3;
        }).length;

        const outstandingFine = fines
          .filter(fine => String(fine.status).toLowerCase() !== 'paid')
          .reduce((sum, fine) => sum + Number(fine.fine || 0), 0);

        setRentals(userRentals);
        setStats({
          availableBooks,
          activeRentals: activeRentals.length,
          dueSoon,
          outstandingFine
        });
      } catch (error) {
        console.error('Failed to load student dashboard:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user?.id]);

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  if (!user) {
    return (
      <div className="main-content">
        <p>Loading user information...</p>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="page-header">
        <h1>{greeting()}, {user.name || user.email} 👋</h1>
        <p>Welcome to your academic dashboard. Manage your loans, reservations, and library account.</p>
      </div>

      {loading && (
        <div className="card" style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: '1.25rem' }}>🔄</span> Loading your real-time library data...
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-4" style={{ marginBottom: '2.5rem' }}>
        <StatCard
          title="Available Books"
          value={stats.availableBooks.toLocaleString()}
          icon="📚"
          type="default"
        />
        <StatCard
          title="Active Rentals"
          value={stats.activeRentals}
          icon="📦"
          type="info"
        />
        <StatCard
          title="Due Soon"
          value={stats.dueSoon}
          icon="⚠️"
          type="warning"
        />
        <StatCard
          title="Outstanding Fine"
          value={`₹${stats.outstandingFine}`}
          icon="💰"
          type={stats.outstandingFine > 0 ? 'danger' : 'success'}
        />
      </div>

      {/* Currently Borrowed Books */}
      <div className="card" style={{ marginBottom: '2.5rem' }}>
        <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
          <div>
            <h2 className="section-title" style={{ margin: 0 }}>Currently Borrowed Books</h2>
            <p style={{ margin: 0, fontSize: '0.875rem' }}>Active loans associated with your student profile</p>
          </div>
          <Link to="/books" className="btn btn-primary btn-sm">
            <span>➕</span> Borrow More Books
          </Link>
        </div>

        {rentals.filter(rental => String(rental.status).toLowerCase() !== 'returned').length > 0 ? (
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Book Title</th>
                  <th>Borrowed Date</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {rentals
                  .filter(rental => String(rental.status).toLowerCase() !== 'returned')
                  .map(rental => (
                    <tr key={rental.id}>
                      <td>
                        <strong>{rental.bookTitle || 'N/A'}</strong>
                      </td>
                      <td>{rental.borrowedDate || 'N/A'}</td>
                      <td>
                        <span style={{ fontWeight: 600 }}>{rental.dueDate || 'N/A'}</span>
                      </td>
                      <td>
                        <StatusBadge status={rental.status} />
                      </td>
                      <td>
                        <Link to="/rentals" className="btn btn-secondary btn-sm">
                          View Details
                        </Link>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <p>You currently have no active book loans. Ready to start reading?</p>
            <Link to="/books" className="btn btn-primary btn-sm">
              Explore Book Catalogue
            </Link>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-3">
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📖</div>
          <h3>Browse Catalogue</h3>
          <p style={{ marginBottom: '1.5rem', color: 'var(--text-light)', fontSize: '0.9rem' }}>
            Search from over 12,000+ textbooks, journals, and academic references.
          </p>
          <Link to="/books" className="btn btn-primary">
            Search Catalogue
          </Link>
        </div>

        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📋</div>
          <h3>My Loan History</h3>
          <p style={{ marginBottom: '1.5rem', color: 'var(--text-light)', fontSize: '0.9rem' }}>
            Inspect past and present borrowings, return dates, and renewal status.
          </p>
          <Link to="/rentals" className="btn btn-primary">
            View My Rentals
          </Link>
        </div>

        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>💳</div>
          <h3>Fines & Payments</h3>
          <p style={{ marginBottom: '1.5rem', color: 'var(--text-light)', fontSize: '0.9rem' }}>
            Check any overdue charges, payment history, and receipt statements.
          </p>
          <Link to="/fines" className="btn btn-primary">
            Manage Fines
          </Link>
        </div>
      </div>
    </div>
  );
}