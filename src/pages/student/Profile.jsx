import { useEffect, useState } from 'react';
import StatusBadge from '../../components/StatusBadge';
import StatCard from '../../components/StatCard';
import apiService from '../../services/api';

export default function Profile({ user }) {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    studentId: user?.studentId || '',
    department: user?.department || '',
    role: user?.role || '',
    joinDate: user?.joinDate || 'August 2024',
    totalBorrowed: 0,
    totalReturned: 0,
    activeRentals: 0,
    outstandingFine: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      return;
    }

    const loadProfileData = async () => {
      try {
        setLoading(true);

        const [rentalsResult, finesResult] = await Promise.all([
          apiService.getRentals(user.id),
          apiService.getFines(user.id)
        ]);

        const rentals = rentalsResult.success ? rentalsResult.data : [];
        const fines = finesResult.success ? finesResult.data : [];

        const activeRentals = rentals.filter(
          rental => String(rental.status).toLowerCase() !== 'returned'
        );

        const returnedRentals = rentals.filter(
          rental => String(rental.status).toLowerCase() === 'returned'
        );

        const outstandingFine = fines
          .filter(fine => String(fine.status).toLowerCase() !== 'paid')
          .reduce((sum, fine) => sum + Number(fine.fine || 0), 0);

        setProfile(prev => ({
          ...prev,
          name: user.name || user.email || '',
          email: user.email || '',
          studentId: user.studentId || '',
          department: user.department || '',
          role: user.role || '',
          totalBorrowed: rentals.length,
          totalReturned: returnedRentals.length,
          activeRentals: activeRentals.length,
          outstandingFine
        }));
      } catch (error) {
        console.error('Failed to load profile:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProfileData();
  }, [user?.id, user?.name, user?.email, user?.studentId, user?.department, user?.role]);

  if (!user) {
    return (
      <div className="main-content">
        <p>Loading user profile...</p>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="page-header">
        <h1>My Academic Profile 👤</h1>
        <p>Manage your university membership details, department affiliations, and circulation privileges.</p>
      </div>

      {loading && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <span>🔄</span> Synchronizing profile data...
        </div>
      )}

      {/* SUMMARY STATS */}
      <div className="grid grid-4" style={{ marginBottom: '2.5rem' }}>
        <StatCard
          title="Total Lifetime Loans"
          value={profile.totalBorrowed}
          icon="📚"
          type="default"
        />
        <StatCard
          title="Active Rentals"
          value={profile.activeRentals}
          icon="📦"
          type="info"
        />
        <StatCard
          title="Completed Returns"
          value={profile.totalReturned}
          icon="✓"
          type="success"
        />
        <StatCard
          title="Outstanding Fines"
          value={`₹${profile.outstandingFine}`}
          icon="💰"
          type={profile.outstandingFine > 0 ? 'danger' : 'success'}
        />
      </div>

      <div className="grid grid-2" style={{ gap: '2rem', alignItems: 'start' }}>
        {/* Profile Information */}
        <div className="card">
          <div className="flex-between" style={{ marginBottom: '1.5rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-light)' }}>
            <div>
              <h2 className="section-title" style={{ margin: 0 }}>Academic Credentials</h2>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Verified Institution Profile</span>
            </div>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? '✕ Cancel' : '✏️ Edit Profile'}
            </button>
          </div>

          {!isEditing ? (
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <div>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '0.2rem' }}>
                  Full Legal Name
                </span>
                <strong style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                  {profile.name || 'Not available'}
                </strong>
              </div>

              <div>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '0.2rem' }}>
                  Institutional Email
                </span>
                <span style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
                  {profile.email || 'Not available'}
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '0.2rem' }}>
                    Student / Roll ID
                  </span>
                  <span style={{ fontSize: '0.95rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                    {profile.studentId || 'N/A'}
                  </span>
                </div>

                <div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '0.2rem' }}>
                    Department
                  </span>
                  <span style={{ fontSize: '0.95rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                    {profile.department || 'N/A'}
                  </span>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '0.2rem' }}>
                    System Role
                  </span>
                  <div style={{ marginTop: '0.25rem' }}>
                    <StatusBadge status="active" /> <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{profile.role || 'STUDENT'}</span>
                  </div>
                </div>

                <div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '0.2rem' }}>
                    Registration Date
                  </span>
                  <span style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
                    {profile.joinDate}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div className="form-group">
                <label>Institutional Email (Locked)</label>
                <input type="email" value={profile.email} disabled />
              </div>

              <div className="form-group">
                <label>Student ID (Locked)</label>
                <input type="text" value={profile.studentId} disabled />
              </div>

              <div className="form-group">
                <label>Department (Locked)</label>
                <input type="text" value={profile.department} disabled />
              </div>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  alert('Profile details saved successfully in local active session.');
                  setIsEditing(false);
                }}
              >
                Save Changes
              </button>
            </div>
          )}
        </div>

        {/* Library Activity & Status Card */}
        <div className="card">
          <h2 className="section-title">Circulation & Account Status</h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginBottom: '1.5rem' }}>
            Current account privileges and institution resource limits.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{
              background: 'var(--bg-surface-hover)',
              padding: '1.25rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-light)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <strong style={{ display: 'block', color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                  Borrowing Limit
                </strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
                  Max 5 physical copies concurrently
                </span>
              </div>
              <span className="badge available">{profile.activeRentals} / 5 used</span>
            </div>

            <div style={{
              background: 'var(--bg-surface-hover)',
              padding: '1.25rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-light)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <strong style={{ display: 'block', color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                  Account Standing
                </strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
                  {profile.outstandingFine > 0 ? 'Dues Pending' : 'Clear Standing'}
                </span>
              </div>
              <span className={profile.outstandingFine > 0 ? 'badge overdue' : 'badge active'}>
                {profile.outstandingFine > 0 ? `₹${profile.outstandingFine} Due` : 'Good Standing'}
              </span>
            </div>

            <div style={{
              background: 'var(--bg-surface-hover)',
              padding: '1.25rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-light)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <strong style={{ display: 'block', color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                  Digital Repository
                </strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
                  Full academic repository access
                </span>
              </div>
              <span className="badge active">Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}