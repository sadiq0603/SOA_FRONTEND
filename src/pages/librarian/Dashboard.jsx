import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../../components/StatCard';
import StatusBadge from '../../components/StatusBadge';
import apiService from '../../services/api';

export default function LibrarianDashboard() {
  const [activity, setActivity] = useState([]);
  const [stats, setStats] = useState({
    totalBooks: 0,
    availableBooks: 0,
    booksIssued: 0,
    overdueBooks: 0,
    activeMembers: 0,
    todaysReturns: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);

        const [
          booksResult,
          studentsResult,
          rentalsResult
        ] = await Promise.all([
          apiService.getBooks(),
          apiService.getStudents(),
          apiService.getAllRentals()
        ]);

        const books = booksResult.success ? booksResult.data : [];
        const students = studentsResult.success ? studentsResult.data : [];
        const rentals = rentalsResult.success ? rentalsResult.data : [];

        const totalBooks = books.reduce((sum, book) => sum + Number(book.totalCopies || 0), 0);
        const availableBooks = books.reduce((sum, book) => sum + Number(book.availableCopies || 0), 0);
        const booksIssued = rentals.filter(rental => rental.status !== 'returned').length;
        const overdueBooks = rentals.filter(rental => String(rental.status).toLowerCase() === 'overdue').length;

        const today = new Date().toISOString().split('T')[0];
        const todaysReturns = rentals.filter(rental =>
          rental.returnedDate && String(rental.returnedDate).startsWith(today)
        ).length;

        setStats({
          totalBooks,
          availableBooks,
          booksIssued,
          overdueBooks,
          activeMembers: students.length,
          todaysReturns
        });

        const activityResult = await apiService.getBorrowingActivity();
        if (activityResult.success) {
          setActivity(activityResult.data.slice(0, 5));
        }
      } catch (error) {
        console.error('Failed to load librarian dashboard:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div className="main-content">
      <div className="page-header">
        <div className="flex-between">
          <div>
            <h1>Librarian Circulation Console 📊</h1>
            <p>Monitor physical catalogue inventory, real-time desk checkouts, and student returns.</p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Link to="/librarian/books" className="btn btn-primary btn-sm">
              <span>➕</span> Add New Book
            </Link>
            <Link to="/librarian/returns" className="btn btn-secondary btn-sm">
              <span>📥</span> Process Return
            </Link>
          </div>
        </div>
      </div>

      {loading && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <span>🔄</span> Synchronizing library inventory and circulation metrics...
        </div>
      )}

      {/* Statistics Grid */}
      <div className="grid grid-3" style={{ marginBottom: '2.5rem' }}>
        <StatCard
          title="Total Catalogue Units"
          value={stats.totalBooks.toLocaleString()}
          icon="📚"
          type="default"
        />
        <StatCard
          title="Available on Shelf"
          value={stats.availableBooks.toLocaleString()}
          icon="✓"
          type="success"
        />
        <StatCard
          title="Books on Loan"
          value={stats.booksIssued}
          icon="📤"
          type="info"
        />
        <StatCard
          title="Overdue Items"
          value={stats.overdueBooks}
          icon="⚠️"
          type={stats.overdueBooks > 0 ? 'danger' : 'default'}
        />
        <StatCard
          title="Registered Students"
          value={stats.activeMembers}
          icon="👥"
          type="default"
        />
        <StatCard
          title="Returns Today"
          value={stats.todaysReturns}
          icon="📥"
          type="success"
        />
      </div>

      {/* Recent Activity Table */}
      <div className="card" style={{ marginBottom: '2.5rem' }}>
        <div className="flex-between" style={{ marginBottom: '1.25rem' }}>
          <div>
            <h2 className="section-title" style={{ margin: 0 }}>Recent Desk Circulation Stream</h2>
            <p style={{ margin: 0, fontSize: '0.85rem' }}>Live borrowing and returns log across all library sections</p>
          </div>
          <Link to="/librarian/borrowings" className="btn btn-secondary btn-sm">
            View Full Activity Log →
          </Link>
        </div>

        {activity.length > 0 ? (
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Student / Borrower</th>
                  <th>Resource Title</th>
                  <th>Activity Type</th>
                  <th>Timestamp</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {activity.map(item => (
                  <tr key={item.id}>
                    <td>
                      <strong>{item.studentName || 'N/A'}</strong>
                    </td>
                    <td>{item.bookTitle || 'N/A'}</td>
                    <td>
                      <span className="badge" style={{ background: 'var(--primary-subtle)', color: 'var(--primary-color)' }}>
                        {item.activity || 'Issue'}
                      </span>
                    </td>
                    <td>{item.date || 'Today'}</td>
                    <td>
                      <StatusBadge status={String(item.status || 'active').toLowerCase().replace(' ', '-')} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">📋</div>
            <p>No recent checkout activity recorded in this session.</p>
          </div>
        )}
      </div>

      {/* Quick Action Cards */}
      <div className="grid grid-3">
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📚</div>
          <h3>Inventory Management</h3>
          <p style={{ marginBottom: '1.5rem', color: 'var(--text-light)', fontSize: '0.9rem' }}>
            Catalog new arrivals, update shelf locations, and adjust copy counts.
          </p>
          <Link to="/librarian/books" className="btn btn-primary">
            Manage Books
          </Link>
        </div>

        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📥</div>
          <h3>Desk Returns Desk</h3>
          <p style={{ marginBottom: '1.5rem', color: 'var(--text-light)', fontSize: '0.9rem' }}>
            Scan returns, auto-calculate overdue penalties, and restock shelves.
          </p>
          <Link to="/librarian/returns" className="btn btn-primary">
            Process Returns
          </Link>
        </div>

        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>⚠️</div>
          <h3>Overdue Monitor</h3>
          <p style={{ marginBottom: '1.5rem', color: 'var(--text-light)', fontSize: '0.9rem' }}>
            Review delayed returns and send student reminder notices.
          </p>
          <Link to="/librarian/overdue" className="btn btn-primary">
            View Overdue Items
          </Link>
        </div>
      </div>
    </div>
  );
}