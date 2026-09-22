import { useState } from 'react';

export default function AdminReports() {
  const [generating, setGenerating] = useState(null);

  const reportModules = [
    {
      id: 'inventory',
      icon: '📊',
      title: 'Catalogue & Inventory Report',
      description: 'Comprehensive audit of titles, shelf allocations, missing stock, and category distribution.',
      badge: 'Inventory'
    },
    {
      id: 'circulation',
      icon: '📈',
      title: 'Circulation & Borrowing Trends',
      description: 'Temporal statistics on borrowing frequencies, high-demand titles, and seasonal returns.',
      badge: 'Circulation'
    },
    {
      id: 'financial',
      icon: '💰',
      title: 'Financial Revenue & Late Fees',
      description: 'Itemized revenue ledger of paid overdue charges, student debt balances, and receipts.',
      badge: 'Finance'
    },
    {
      id: 'users',
      icon: '👥',
      title: 'Member Demographics & Engagement',
      description: 'Active vs dormant student accounts, department usage rates, and registration cohorts.',
      badge: 'Users'
    },
    {
      id: 'overdue',
      icon: '⚠️',
      title: 'Overdue & Risk Audit',
      description: 'Complete delinquency roster with overdue duration, contact logs, and recovery status.',
      badge: 'Compliance'
    },
    {
      id: 'period',
      icon: '📅',
      title: 'Custom Fiscal / Academic Period',
      description: 'Tailored time-bounded analytics export configured for semester accreditation audits.',
      badge: 'Accreditation'
    }
  ];

  const handleGenerate = (report) => {
    setGenerating(report.id);
    setTimeout(() => {
      setGenerating(null);
      alert(`Report generated: "${report.title}" exported successfully as PDF/CSV summary.`);
    }, 900);
  };

  return (
    <div className="main-content">
      <div className="page-header">
        <div className="flex-between">
          <div>
            <h1>Analytics & Institutional Reports 📈</h1>
            <p>Generate verifiable data exports, library circulation metrics, and accreditation summaries.</p>
          </div>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            6 Automated Export Engines
          </span>
        </div>
      </div>

      <div className="grid grid-2" style={{ gap: '1.75rem' }}>
        {reportModules.map((report) => (
          <div className="card" key={report.id} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="flex-between">
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--primary-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.75rem'
              }}>
                {report.icon}
              </div>
              <span className="badge active">{report.badge}</span>
            </div>

            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '0.35rem' }}>{report.title}</h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', lineHeight: 1.6 }}>
                {report.description}
              </p>
            </div>

            <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-light)', display: 'flex', gap: '0.75rem' }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => handleGenerate(report)}
                disabled={generating === report.id}
                style={{ flex: 1 }}
              >
                <span>{generating === report.id ? '⏳' : '📥'}</span>
                {generating === report.id ? 'Compiling Report...' : 'Generate PDF Report'}
              </button>

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  alert(`CSV data sheet exported for ${report.title}`);
                }}
              >
                CSV Export
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
