export default function StatusBadge({ status }) {
  if (!status) return null;

  const key = String(status).toLowerCase().replace(/_/g, '-');

  const statusMap = {
    'active': { label: 'Active', class: 'badge active' },
    'due-soon': { label: 'Due Soon', class: 'badge due-soon' },
    'overdue': { label: 'Overdue', class: 'badge overdue' },
    'returned': { label: 'Returned', class: 'badge returned' },
    'available': { label: 'Available', class: 'badge available' },
    'low-stock': { label: 'Low Stock', class: 'badge low-stock' },
    'unavailable': { label: 'Unavailable', class: 'badge unavailable' },
    'paid': { label: 'Paid', class: 'badge paid' },
    'unpaid': { label: 'Unpaid', class: 'badge unpaid' },
    'pending': { label: 'Pending', class: 'badge unpaid' },
    'completed': { label: 'Completed', class: 'badge returned' }
  };

  const statusInfo = statusMap[key] || { label: status, class: 'badge' };

  return <span className={statusInfo.class}>{statusInfo.label}</span>;
}
