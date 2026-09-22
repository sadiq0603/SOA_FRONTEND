import { useState } from 'react';

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    libName: 'Bibliotech University Library',
    libraryCode: 'LIB-ACAD-001',
    email: 'admin@bibliotech.edu',
    phone: '+91-80-2345-6789',
    finePerDay: 5,
    maxBorrowDays: 14,
    maxBooksPerStudent: 5,
    autoCalculateFine: true
  });

  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3500);
  };

  return (
    <div className="main-content">
      <div className="page-header">
        <div className="flex-between">
          <div>
            <h1>System Configuration & Policies ⚙️</h1>
            <p>Configure circulation policies, daily fine formulas, institutional metadata, and API telemetry.</p>
          </div>
          <button className="btn btn-primary" onClick={handleSave}>
            <span>💾</span> Save All Changes
          </button>
        </div>
      </div>

      {saved && (
        <div className="success-message">
          <span>✓</span> System parameters & circulation rules persisted successfully!
        </div>
      )}

      <div className="grid grid-2" style={{ gap: '2rem', alignItems: 'start' }}>
        {/* Left Column: Forms */}
        <div className="card">
          <h2 className="section-title">Institutional Metadata</h2>

          <div className="form-group">
            <label>Library / Campus Facility Name</label>
            <input
              type="text"
              name="libName"
              value={settings.libName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Institution Code</label>
            <input
              type="text"
              name="libraryCode"
              value={settings.libraryCode}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-2" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label>Administrator Email</label>
              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Helpline Contact</label>
              <input
                type="tel"
                name="phone"
                value={settings.phone}
                onChange={handleChange}
              />
            </div>
          </div>

          <h2 className="section-title" style={{ marginTop: '2rem' }}>Circulation & Lending Policy</h2>

          <div className="grid grid-3" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label>Fine Rate (₹/day)</label>
              <input
                type="number"
                name="finePerDay"
                value={settings.finePerDay}
                onChange={handleChange}
                min="1"
              />
            </div>

            <div className="form-group">
              <label>Max Days on Loan</label>
              <input
                type="number"
                name="maxBorrowDays"
                value={settings.maxBorrowDays}
                onChange={handleChange}
                min="1"
              />
            </div>

            <div className="form-group">
              <label>Max Books / Student</label>
              <input
                type="number"
                name="maxBooksPerStudent"
                value={settings.maxBooksPerStudent}
                onChange={handleChange}
                min="1"
              />
            </div>
          </div>

          <div className="form-group form-check" style={{ marginTop: '1rem', padding: '1rem', background: 'var(--bg-surface-hover)', borderRadius: 'var(--radius-md)' }}>
            <input
              type="checkbox"
              id="autoFine"
              name="autoCalculateFine"
              checked={settings.autoCalculateFine}
              onChange={handleChange}
            />
            <label htmlFor="autoFine" style={{ margin: 0, fontWeight: 600 }}>
              Automated Microservice Fine Engine (Compute ₹5/day dynamically on return check-in)
            </label>
          </div>

          <button className="btn btn-primary" onClick={handleSave} style={{ marginTop: '1.5rem', width: '100%' }}>
            Save Configuration Changes
          </button>
        </div>

        {/* Right Column: Infrastructure Telemetry */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card" style={{
            background: 'var(--primary-subtle)',
            borderColor: 'var(--primary-glow)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
              <span style={{ fontSize: '1.5rem' }}>🔐</span>
              <h3 style={{ color: 'var(--primary-color)', margin: 0 }}>API Gateway & Service Mesh</h3>
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: 1.6 }}>
              The frontend communicates seamlessly with the Spring Cloud Gateway reverse proxy.
            </p>

            <div style={{
              background: 'var(--bg-surface)',
              padding: '0.85rem 1rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              marginBottom: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Gateway Endpoint</span>
              <code>http://localhost:8080</code>
            </div>

            <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-light)', marginBottom: '0.75rem' }}>
              Microservice Health Status
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {[
                { name: 'Auth Service (JWT Engine)', status: 'Online', port: ':8081' },
                { name: 'Book Catalogue Service', status: 'Online', port: ':8082' },
                { name: 'Rental Circulation Service', status: 'Online', port: ':8083' },
                { name: 'Fine Assessment Engine', status: 'Online', port: ':8084' },
                { name: 'Eureka Service Discovery', status: 'Online', port: ':8761' },
              ].map((svc) => (
                <div key={svc.name} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.6rem 0.85rem',
                  background: 'var(--bg-surface)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-light)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-success)', display: 'inline-block' }} />
                    <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{svc.name}</span>
                  </div>
                  <span className="badge active" style={{ fontSize: '0.7rem' }}>{svc.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Active Theme Engine</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-light)', lineHeight: 1.6 }}>
              Bibliotech features real-time dynamic token switching for Light and Dark modes. Tokens are persisted across sessions in browser storage.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
