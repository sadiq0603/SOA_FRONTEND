import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

export default function BookCard({ book }) {
  const getInitials = (title = '') => {
    return title
      .split(' ')
      .filter(Boolean)
      .map(word => word[0])
      .join('')
      .substring(0, 3)
      .toUpperCase();
  };

  const getGradient = (category = '') => {
    const cat = category.toLowerCase();
    if (cat.includes('computer') || cat.includes('tech')) {
      return 'linear-gradient(135deg, #0f766e 0%, #1e1b4b 100%)';
    }
    if (cat.includes('math') || cat.includes('physics')) {
      return 'linear-gradient(135deg, #4338ca 0%, #0f172a 100%)';
    }
    if (cat.includes('electronics')) {
      return 'linear-gradient(135deg, #0369a1 0%, #082f49 100%)';
    }
    if (cat.includes('manage') || cat.includes('business')) {
      return 'linear-gradient(135deg, #b45309 0%, #451a03 100%)';
    }
    return 'linear-gradient(135deg, #0f766e 0%, #064e3b 100%)';
  };

  return (
    <div className="book-card">
      <div className="book-cover" style={{ background: getGradient(book.category) }}>
        <span>{getInitials(book.title)}</span>
        <div style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          zIndex: 2
        }}>
          <StatusBadge status={book.status || (Number(book.availableCopies) > 0 ? 'available' : 'unavailable')} />
        </div>
      </div>
      <div className="book-info">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
          <span style={{
            fontSize: '0.75rem',
            fontWeight: '700',
            color: 'var(--primary-color)',
            background: 'var(--primary-subtle)',
            padding: '0.2rem 0.6rem',
            borderRadius: 'var(--radius-full)',
            border: '1px solid var(--primary-glow)'
          }}>
            {book.category || 'General'}
          </span>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            ISBN: {book.isbn || 'N/A'}
          </span>
        </div>

        <h3 title={book.title}>{book.title}</h3>
        <p className="author">by {book.author}</p>

        <div className="details">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>Available Copies:</span>
            <strong style={{ color: Number(book.availableCopies) > 0 ? 'var(--color-success-text)' : 'var(--color-danger-text)' }}>
              {book.availableCopies ?? 0} / {book.totalCopies ?? 0}
            </strong>
          </div>
          {book.location && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Shelf Location:</span>
              <span>{book.location}</span>
            </div>
          )}
        </div>

        <Link to={`/books/${book.id}`} className="btn btn-primary btn-sm action-btn">
          <span>📖</span> View Book Details
        </Link>
      </div>
    </div>
  );
}
