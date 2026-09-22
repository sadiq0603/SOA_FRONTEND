export default function StatCard({ title, value, type = 'default', icon = '📊' }) {
  const typeClass = {
    'default': 'stat-card',
    'success': 'stat-card success',
    'warning': 'stat-card warning',
    'danger': 'stat-card danger',
    'info': 'stat-card info'
  };

  return (
    <div className={typeClass[type] || 'stat-card'}>
      <div className="stat-card-icon" aria-hidden="true">
        {icon}
      </div>
      <div>
        <h3 className="stat-card-label">{title}</h3>
        <div className="stat-card-value">{value}</div>
      </div>
    </div>
  );
}
