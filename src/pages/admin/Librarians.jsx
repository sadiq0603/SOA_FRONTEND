import { useEffect, useState } from "react";
import StatusBadge from "../../components/StatusBadge";
import apiService from "../../services/api";

export default function AdminLibrarians() {
  const [librarians, setLibrarians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadLibrarians = async () => {
    setLoading(true);
    setError("");

    try {
      const result = await apiService.getLibrarians();
      let users = [];

      if (Array.isArray(result)) {
        users = result;
      } else if (Array.isArray(result?.data)) {
        users = result.data;
      } else if (Array.isArray(result?.content)) {
        users = result.content;
      } else if (result?.data && Array.isArray(result.data.content)) {
        users = result.data.content;
      }

      const onlyLibrarians = users.filter((user) => {
        return String(user.role || "").toUpperCase() === "LIBRARIAN";
      });

      setLibrarians(onlyLibrarians);
    } catch (err) {
      console.error("Load librarians error:", err);
      setError(err.message || "Failed to load librarians.");
      setLibrarians([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLibrarians();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleAddLibrarian = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.name.trim()) {
      setError("Librarian full name is required.");
      return;
    }

    if (!formData.email.trim()) {
      setError("Librarian email is required.");
      return;
    }

    if (!formData.password.trim()) {
      setError("Librarian password is required.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    setSaving(true);

    try {
      const result = await apiService.registerUser({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        role: "LIBRARIAN",
      });

      if (!result.success) {
        setError(result.message || "Failed to add librarian.");
        return;
      }

      setSuccess("Librarian credentials registered successfully.");
      setFormData({
        name: "",
        email: "",
        password: "",
      });
      setShowAddForm(false);
      await loadLibrarians();
    } catch (err) {
      console.error("Add librarian error:", err);
      setError(err.message || "Failed to add librarian.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteLibrarian = async (librarian) => {
    if (String(librarian.role || "").toUpperCase() !== "LIBRARIAN") {
      setError("Only users with the LIBRARIAN role can be deleted from this page.");
      return;
    }

    const librarianName = librarian.name || librarian.fullName || librarian.email || "this librarian";
    const confirmed = window.confirm(`Are you sure you want to revoke access for ${librarianName}?`);
    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      const result = await apiService.deleteUser(librarian.id);
      if (!result.success) {
        setError(result.message || "Failed to delete librarian.");
        return;
      }

      setSuccess("Librarian account removed successfully.");
      setLibrarians((current) => current.filter((item) => item.id !== librarian.id));
    } catch (err) {
      console.error("Delete librarian error:", err);
      setError(err.message || "Failed to delete librarian.");
    }
  };

  return (
    <div className="main-content">
      <div className="page-header">
        <div className="flex-between">
          <div>
            <h1>Librarian Staff Management 🧑‍💼</h1>
            <p>Onboard library desk operators, grant cataloguing privileges, and manage credentials.</p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => {
              setError("");
              setSuccess("");
              setShowAddForm(true);
            }}
          >
            <span>➕</span> Onboard Librarian
          </button>
        </div>
      </div>

      {success && (
        <div className="success-message">
          <span>✓</span> {success}
        </div>
      )}

      {error && (
        <div className="error-message">
          <span>⚠️</span> {error}
        </div>
      )}

      {loading ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔄</div>
          <p>Querying librarian roster...</p>
        </div>
      ) : librarians.length > 0 ? (
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Operator ID</th>
                <th>Staff Name</th>
                <th>Staff Email</th>
                <th>Assigned Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {librarians.map((librarian) => (
                <tr key={librarian.id}>
                  <td>
                    <code>{librarian.id}</code>
                  </td>
                  <td>
                    <strong>{librarian.name || librarian.fullName || "Librarian"}</strong>
                  </td>
                  <td>{librarian.email}</td>
                  <td>
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '0.2rem 0.6rem',
                      borderRadius: 'var(--radius-full)',
                      background: 'var(--primary-subtle)',
                      color: 'var(--primary-color)'
                    }}>
                      LIBRARIAN
                    </span>
                  </td>
                  <td>
                    <StatusBadge status={librarian.status || "ACTIVE"} />
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDeleteLibrarian(librarian)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">🧑‍💼</div>
          <h3>No librarians registered yet</h3>
          <p>Add librarian accounts to allow staff members to manage books and returns.</p>
          <button className="btn btn-primary btn-sm" onClick={() => setShowAddForm(true)}>
            Onboard First Librarian
          </button>
        </div>
      )}

      {/* ADD LIBRARIAN MODAL */}
      {showAddForm && (
        <div className="modal-overlay" onClick={() => setShowAddForm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '520px' }}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>🧑‍💼</span>
                <h2>Register New Librarian</h2>
              </div>
              <button className="modal-close" onClick={() => setShowAddForm(false)}>×</button>
            </div>

            <form onSubmit={handleAddLibrarian}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Full Staff Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Sarah Jenkins"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Official Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="s.jenkins@academic.edu"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Initial Secure Password *</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Minimum 6 characters"
                    required
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowAddForm(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={saving}
                >
                  {saving ? 'Registering...' : 'Create Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}