import { useEffect, useState } from 'react';
import BookCard from '../../components/BookCard';
import apiService from '../../services/api';

export default function Books() {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedAvailability, setSelectedAvailability] = useState('All');
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'Computer Science', 'Mathematics', 'Electronics', 'Management', 'Physics'];
  const availabilityOptions = ['All', 'Available', 'Low Stock', 'Unavailable'];

  useEffect(() => {
    const loadBooks = async () => {
      setLoading(true);
      const result = await apiService.getBooks({
        search,
        category: selectedCategory,
        availability: selectedAvailability
      });
      if (result.success) {
        setBooks(result.data);
        setFilteredBooks(result.data);
      }
      setLoading(false);
    };
    loadBooks();
  }, [search, selectedCategory, selectedAvailability]);

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSelectedAvailability('All');
  };

  return (
    <div className="main-content">
      <div className="page-header">
        <div className="flex-between">
          <div>
            <h1>Library Book Catalogue 📚</h1>
            <p>Explore, search, and discover physical & digital resources from our academic collection.</p>
          </div>
          <div style={{
            fontSize: '0.9rem',
            color: 'var(--text-light)',
            background: 'var(--bg-surface)',
            padding: '0.5rem 1rem',
            borderRadius: 'var(--radius-full)',
            border: '1px solid var(--border-color)',
            fontWeight: 600
          }}>
            Showing {filteredBooks.length} titles
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card" style={{ marginBottom: '2.5rem' }}>
        <div className="form-group" style={{ marginBottom: '1.25rem' }}>
          <label htmlFor="catalog-search">Search Catalogue</label>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', fontSize: '1.1rem' }}>
              🔍
            </span>
            <input
              id="catalog-search"
              type="text"
              placeholder="Search by title, author, category, or ISBN number..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: '100%', paddingLeft: '3rem' }}
            />
          </div>
        </div>

        {/* Quick Category Chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}>
          {categories.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={selectedCategory === cat ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'}
              style={{ borderRadius: 'var(--radius-full)' }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-2" style={{ gap: '1rem' }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label>Filter by Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="form-group" style={{ margin: 0 }}>
            <label>Filter by Availability</label>
            <select
              value={selectedAvailability}
              onChange={(e) => setSelectedAvailability(e.target.value)}
            >
              {availabilityOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>

        {(search || selectedCategory !== 'All' || selectedAvailability !== 'All') && (
          <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={resetFilters}
            >
              ✕ Reset All Filters
            </button>
          </div>
        )}
      </div>

      {/* Books Grid */}
      {loading ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔄</div>
          <p>Searching catalogue for available titles...</p>
        </div>
      ) : filteredBooks.length > 0 ? (
        <div className="grid grid-3">
          {filteredBooks.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <h3>No matching books found</h3>
          <p>We could not find any titles matching your current filter criteria.</p>
          <button type="button" className="btn btn-primary btn-sm" onClick={resetFilters}>
            Clear Filters & Show All
          </button>
        </div>
      )}
    </div>
  );
}
