import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './styles/global.css';
import './styles/theme.css';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import ProtectedRoute from './components/ProtectedRoute';

// API
import {
  getStoredUser,
  getToken,
  logout as apiLogout,
  validateToken
} from './services/api';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';

// Student Pages
import StudentDashboard from './pages/student/Dashboard';
import StudentBooks from './pages/student/Books';
import BookDetails from './pages/student/BookDetails';
import StudentRentals from './pages/student/Rentals';
import StudentFines from './pages/student/Fines';
import StudentProfile from './pages/student/Profile';

// Librarian Pages
import LibrarianDashboard from './pages/librarian/Dashboard';
import LibrarianBooks from './pages/librarian/Books';
import LibrarianBorrowings from './pages/librarian/Borrowings';
import LibrarianReturns from './pages/librarian/Returns';
import LibrarianMembers from './pages/librarian/Members';
import LibrarianOverdue from './pages/librarian/Overdue';
import LibrarianFines from './pages/librarian/Fines';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminBooks from './pages/admin/Books';
import AdminUsers from './pages/admin/Users';
import AdminLibrarians from './pages/admin/Librarians';
import AdminRentals from './pages/admin/Rentals';
import AdminFines from './pages/admin/Fines';
import AdminReports from './pages/admin/Reports';
import AdminSettings from './pages/admin/Settings';

const themeTokens = {
  light: {
    '--primary-color': '#0f766e',
    '--primary-light': '#14b8a6',
    '--primary-dark': '#0a4f4a',
    '--bg-light': '#f8fafc',
    '--bg-white': '#ffffff',
    '--text-color': '#0f172a',
    '--text-light': '#64748b',
    '--border-color': '#e2e8f0'
  },
  dark: {
    '--primary-color': '#14b8a6',
    '--primary-light': '#5eead4',
    '--primary-dark': '#0f766e',
    '--bg-light': '#090e17',
    '--bg-white': '#111a28',
    '--text-color': '#f8fafc',
    '--text-light': '#94a3b8',
    '--border-color': 'rgba(255, 255, 255, 0.09)'
  }
};

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('bibliotech-theme');
    return savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : 'light';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    Object.entries(themeTokens[theme]).forEach(([token, value]) => {
      document.documentElement.style.setProperty(token, value);
    });
    localStorage.setItem('bibliotech-theme', theme);
  }, [theme]);

  /*
   * ============================================================
   * RESTORE LOGIN FROM REAL JWT
   * ============================================================
   */
  useEffect(() => {
    const restoreLogin = async () => {
      try {
        const token = getToken();
        const storedUser = getStoredUser();

        /*
         * No token means user is not logged in.
         */
        if (!token) {
          setUser(null);
          setLoading(false);
          return;
        }

        /*
         * We already have the user information decoded
         * from the JWT by api.js.
         */
        if (storedUser) {
          setUser(storedUser);

          /*
           * Optionally verify that the JWT is still valid
           * with the backend.
           */
          const validation = await validateToken();

          if (!validation.success) {
            setUser(null);
          }
        } else {
          /*
           * Token exists but user information is missing.
           * Remove invalid session.
           */
          apiLogout();
          setUser(null);
        }

      } catch (error) {
        console.error('Failed to restore login:', error);

        apiLogout();
        setUser(null);

      } finally {
        setLoading(false);
      }
    };

    restoreLogin();
  }, []);

  /*
   * ============================================================
   * LOGIN
   * ============================================================
   */
  const handleLogin = (userData) => {

    console.log('User logged in:', userData);

    /*
     * loginUser() in api.js already stores:
     *
    * token and user stay in memory for the active session.
     *
     * Here we only update React state.
     */
    if (userData?.user) {
      setUser(userData.user);
    } else if (userData?.role) {
      setUser(userData);
    }
  };

  /*
   * ============================================================
   * LOGOUT
   * ============================================================
   */
  const handleLogout = () => {

    apiLogout();

    setUser(null);
  };

  /*
   * ============================================================
   * LOADING
   * ============================================================
   */
  if (loading) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          background: 'var(--bg-main)',
          color: 'var(--text-primary)',
          fontSize: '1.1rem',
          fontFamily: 'var(--font-display)'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <div style={{ fontSize: '2.8rem', animation: 'bounce 1.5s infinite' }}>📖</div>
          <div style={{ fontWeight: 700 }}>Bibliotech Platform</div>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Loading academic workspace...</div>
        </div>
      </div>
    );
  }

  return (
    <Router>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh'
        }}
      >

        <Navbar
          user={user}
          onLogout={handleLogout}
          theme={theme}
          onToggleTheme={() => setTheme((currentTheme) => currentTheme === 'light' ? 'dark' : 'light')}
        />

        <div
          style={{
            display: 'flex',
            flex: 1
          }}
        >

          {user && (
            <Sidebar
              role={user.role}
              onLogout={handleLogout}
            />
          )}

          <main
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column'
            }}
          >

            <Routes>

              {/* ================================================== */}
              {/* PUBLIC ROUTES */}
              {/* ================================================== */}

              <Route
                path="/"
                element={<Home onLogin={handleLogin} />}
              />

              <Route
                path="/login"
                element={
                  <Login
                    onLogin={handleLogin}
                  />
                }
              />

              <Route
                path="/register"
                element={
                  <Register
                    onLogin={handleLogin}
                  />
                }
              />

              <Route
                path="/books"
                element={<StudentBooks />}
              />

              <Route
                path="/books/:id"
                element={
                  <BookDetails
                    user={user}
                  />
                }
              />

              {/* ================================================== */}
              {/* STUDENT ROUTES */}
              {/* ================================================== */}

              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute
                    user={user}
                    requiredRole="STUDENT"
                  >
                    <StudentDashboard user={user} />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/rentals"
                element={
                  <ProtectedRoute
                    user={user}
                    requiredRole="STUDENT"
                  >
                    <StudentRentals user={user} />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/fines"
                element={
                  <ProtectedRoute
                    user={user}
                    requiredRole="STUDENT"
                  >
                    <StudentFines user={user} />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/profile"
                element={
                  <ProtectedRoute user={user}>
                    <StudentProfile user={user} />
                  </ProtectedRoute>
                }
              />

              {/* ================================================== */}
              {/* LIBRARIAN ROUTES */}
              {/* ================================================== */}

              <Route
                path="/librarian"
                element={
                  <ProtectedRoute
                    user={user}
                    requiredRole="LIBRARIAN"
                  >
                    <LibrarianDashboard />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/librarian/books"
                element={
                  <ProtectedRoute
                    user={user}
                    requiredRole="LIBRARIAN"
                  >
                    <LibrarianBooks />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/librarian/borrowings"
                element={
                  <ProtectedRoute
                    user={user}
                    requiredRole="LIBRARIAN"
                  >
                    <LibrarianBorrowings />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/librarian/returns"
                element={
                  <ProtectedRoute
                    user={user}
                    requiredRole="LIBRARIAN"
                  >
                    <LibrarianReturns />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/librarian/overdue"
                element={
                  <ProtectedRoute
                    user={user}
                    requiredRole="LIBRARIAN"
                  >
                    <LibrarianOverdue />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/librarian/members"
                element={
                  <ProtectedRoute
                    user={user}
                    requiredRole="LIBRARIAN"
                  >
                    <LibrarianMembers />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/librarian/fines"
                element={
                  <ProtectedRoute
                    user={user}
                    requiredRole="LIBRARIAN"
                  >
                    <LibrarianFines />
                  </ProtectedRoute>
                }
              />

              {/* ================================================== */}
              {/* ADMIN ROUTES */}
              {/* ================================================== */}

              <Route
                path="/admin"
                element={
                  <ProtectedRoute
                    user={user}
                    requiredRole="ADMIN"
                  >
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/books"
                element={
                  <ProtectedRoute
                    user={user}
                    requiredRole="ADMIN"
                  >
                    <AdminBooks />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/users"
                element={
                  <ProtectedRoute
                    user={user}
                    requiredRole="ADMIN"
                  >
                    <AdminUsers />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/librarians"
                element={
                  <ProtectedRoute
                    user={user}
                    requiredRole="ADMIN"
                  >
                    <AdminLibrarians />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/rentals"
                element={
                  <ProtectedRoute
                    user={user}
                    requiredRole="ADMIN"
                  >
                    <AdminRentals />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/fines"
                element={
                  <ProtectedRoute
                    user={user}
                    requiredRole="ADMIN"
                  >
                    <AdminFines />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/reports"
                element={
                  <ProtectedRoute
                    user={user}
                    requiredRole="ADMIN"
                  >
                    <AdminReports />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/settings"
                element={
                  <ProtectedRoute
                    user={user}
                    requiredRole="ADMIN"
                  >
                    <AdminSettings />
                  </ProtectedRoute>
                }
              />

              {/* ================================================== */}
              {/* CATCH ALL */}
              {/* ================================================== */}

              <Route
                path="*"
                element={<Navigate to="/" />}
              />

            </Routes>

          </main>

        </div>

        <Footer />

      </div>

    </Router>
  );
}

export default App;
