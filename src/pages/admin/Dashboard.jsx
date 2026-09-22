import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import StatCard from "../../components/StatCard";
import StatusBadge from "../../components/StatusBadge";
import apiService from "../../services/api";

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalBooks: 0,
    availableBooks: 0,
    activeRentals: 0,
    overdueBooks: 0,
    totalUsers: 0,
    totalFines: 0,
  });
  const [recentUsers, setRecentUsers] = useState([]);
  const [error, setError] = useState("");


  const getArray = (result) => {
    if (!result) return [];
    if (Array.isArray(result)) return result;
    if (Array.isArray(result.data)) return result.data;
    if (Array.isArray(result.content)) return result.content;
    if (result.data && Array.isArray(result.data.content)) return result.data.content;
    return [];
  };

  const loadDashboard = async () => {
    setLoading(true);
    setError("");

    try {
      const [
        booksResult,
        usersResult,
        rentalsResult,
        finesResult,
      ] = await Promise.allSettled([
        apiService.getBooks({ size: 100 }),
        apiService.getUsers(),
        apiService.getRentals(),
        apiService.getFines(),
      ]);

      let books = [];
      if (booksResult.status === "fulfilled") {
        books = getArray(booksResult.value);
      }
      const totalBooks = books.length;
      const availableBooks = books.reduce((total, book) => total + Number(book.availableCopies || 0), 0);

      let users = [];
      if (usersResult.status === "fulfilled") {
        users = getArray(usersResult.value);
      }

      let rentals = [];
      if (rentalsResult.status === "fulfilled") {
        rentals = getArray(rentalsResult.value);
      }

      const activeRentals = rentals.filter((rental) => {
        const status = String(rental.status || "").toUpperCase();
        return (
          status === "ACTIVE" ||
          status === "BORROWED" ||
          status === "ISSUED"
        );
      }).length;

      const now = new Date();
      const overdueBooks = rentals.filter((rental) => {
        const status = String(rental.status || "").toUpperCase();
        const dueDate = rental.dueDate || rental.returnDate || rental.expectedReturnDate;
        if (!dueDate) return status === "OVERDUE";
        return (
          status !== "RETURNED" &&
          status !== "COMPLETED" &&
          new Date(dueDate) < now
        );
      }).length;

      let fines = [];
      if (finesResult.status === "fulfilled") {
        fines = getArray(finesResult.value);
      }

      const totalFines = fines.reduce((total, fine) => {
        const amount = fine.amount ?? fine.fineAmount ?? fine.totalAmount ?? fine.balance ?? 0;
        return total + Number(amount || 0);
      }, 0);

      const sortedUsers = [...users].sort((a, b) => {
        const dateA = new Date(a.createdAt || a.createdDate || 0);
        const dateB = new Date(b.createdAt || b.createdDate || 0);
        return dateB - dateA;
      });

      setRecentUsers(sortedUsers.slice(0, 5));
      setStats({
        totalBooks,
        availableBooks,
        activeRentals,
        overdueBooks,
        totalUsers: users.length,
        totalFines,
      });
    } catch (loadError) {
      console.error("Dashboard loading error:", loadError);
      setError(loadError.message || "Unable to load dashboard information.");
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <div className="main-content">
      <div className="page-header">
        <div className="flex-between">
          <div>
            <h1>Executive Administration Console 🛡️</h1>
            <p>System-wide operational metrics, user governance, and infrastructure analytics.</p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Link to="/admin/books" className="btn btn-primary btn-sm">
              <span>📚</span> Manage Books
            </Link>
            <Link to="/admin/librarians" className="btn btn-secondary btn-sm">
              <span>🧑‍💼</span> Staff Roster
            </Link>
          </div>
        </div>
      </div>

      {error && (
        <div className="error-message">
          <span>⚠️</span> {error}
        </div>
      )}

      {loading && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <span>🔄</span> Aggregating institutional data streams...
        </div>
      )}

      {/* STAT METRICS */}
      <div className="grid grid-3" style={{ marginBottom: '2.5rem' }}>
        <StatCard
          title="Total Catalogue Titles"
          value={stats.totalBooks}
          icon="📚"
          type="default"
        />
        <StatCard
          title="Available Inventory"
          value={stats.availableBooks}
          icon="✓"
          type="success"
        />
        <StatCard
          title="Active Loans"
          value={stats.activeRentals}
          icon="📦"
          type="info"
        />
        <StatCard
          title="Overdue Items"
          value={stats.overdueBooks}
          icon="⚠️"
          type={stats.overdueBooks > 0 ? "danger" : "default"}
        />
        <StatCard
          title="Total Accounts"
          value={stats.totalUsers}
          icon="👥"
          type="default"
        />
        <StatCard
          title="Assessed Fines"
          value={formatCurrency(stats.totalFines)}
          icon="💰"
          type="warning"
        />
      </div>

      {/* RECENT USER ACCOUNTS */}
      <div className="card" style={{ marginBottom: '2.5rem' }}>
        <div className="flex-between" style={{ marginBottom: '1.25rem' }}>
          <div>
            <h2 className="section-title" style={{ margin: 0 }}>Newly Registered Accounts</h2>
            <p style={{ margin: 0, fontSize: '0.85rem' }}>Latest student & staff registrations in the platform</p>
          </div>
          <Link to="/admin/users" className="btn btn-secondary btn-sm">
            Manage All Users →
          </Link>
        </div>

        {recentUsers.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">👥</div>
            <p>No user accounts recorded in this session.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>User Profile</th>
                  <th>Institutional Email</th>
                  <th>System Role</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentUsers.map((u) => (
                  <tr key={u.id}>
                    <td>
                      <strong>{u.name || u.fullName || "Member"}</strong>
                    </td>
                    <td>{u.email || "-"}</td>
                    <td>
                      <span style={{
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        padding: '0.2rem 0.6rem',
                        borderRadius: 'var(--radius-full)',
                        background: 'var(--primary-subtle)',
                        color: 'var(--primary-color)'
                      }}>
                        {u.role || "STUDENT"}
                      </span>
                    </td>
                    <td>
                      <StatusBadge status={u.status || "ACTIVE"} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* QUICK WORKSPACE CONTROLS */}
      <h2 className="section-title" style={{ marginBottom: '1rem' }}>Administrative Modules</h2>
      <div className="grid grid-3">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ fontSize: "2rem" }}>👥</div>
          <div>
            <h3 style={{ margin: 0 }}>User Administration</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-light)', marginTop: '0.35rem' }}>
              Manage students, grant permissions, and review account records.
            </p>
          </div>
          <Link to="/admin/users" className="btn btn-primary" style={{ marginTop: 'auto' }}>
            Manage Users
          </Link>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ fontSize: "2rem" }}>📚</div>
          <div>
            <h3 style={{ margin: 0 }}>Catalogue Control</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-light)', marginTop: '0.35rem' }}>
              Add, inspect, batch edit, and archive library volumes.
            </p>
          </div>
          <Link to="/admin/books" className="btn btn-primary" style={{ marginTop: 'auto' }}>
            Manage Books
          </Link>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ fontSize: "2rem" }}>🧑‍💼</div>
          <div>
            <h3 style={{ margin: 0 }}>Librarian Roster</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-light)', marginTop: '0.35rem' }}>
              Onboard library managers and manage staff access tokens.
            </p>
          </div>
          <Link to="/admin/librarians" className="btn btn-primary" style={{ marginTop: 'auto' }}>
            Manage Librarians
          </Link>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ fontSize: "2rem" }}>📋</div>
          <div>
            <h3 style={{ margin: 0 }}>Circulation Ledger</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-light)', marginTop: '0.35rem' }}>
              System-wide audit trail of all historical and active loans.
            </p>
          </div>
          <Link to="/admin/rentals" className="btn btn-primary" style={{ marginTop: 'auto' }}>
            View Circulation
          </Link>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ fontSize: "2rem" }}>💰</div>
          <div>
            <h3 style={{ margin: 0 }}>Financial Oversight</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-light)', marginTop: '0.35rem' }}>
              Inspect fine revenue, waive late fees, and export balance sheets.
            </p>
          </div>
          <Link to="/admin/fines" className="btn btn-primary" style={{ marginTop: 'auto' }}>
            View Fine Ledger
          </Link>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ fontSize: "2rem" }}>⚙️</div>
          <div>
            <h3 style={{ margin: 0 }}>System Settings</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-light)', marginTop: '0.35rem' }}>
              Configure loan periods, daily fine rates, and gateway telemetry.
            </p>
          </div>
          <Link to="/admin/settings" className="btn btn-primary" style={{ marginTop: 'auto' }}>
            System Settings
          </Link>
        </div>
      </div>
    </div>
  );
}