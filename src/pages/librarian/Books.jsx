import { useEffect, useState } from 'react';
import Modal from '../../components/Modal';
import StatusBadge from '../../components/StatusBadge';
import apiService from '../../services/api';

export default function LibrarianBooks() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [formData, setFormData] = useState({ title: '', author: '', isbn: '', category: '', totalCopies: '', location: '' });
  const [editFormData, setEditFormData] = useState({ title: '', author: '', isbn: '', category: '', totalCopies: '', location: '', status: '' });
  const [editingBookId, setEditingBookId] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBooks = async () => {
      setLoading(true);
      try {
        const result = await apiService.getBooks({ search });
        if (result.success) {
          setBooks(result.data);
        }
      } catch (err) {
        console.error('Load books error:', err);
      } finally {
        setLoading(false);
      }
    };
    loadBooks();
  }, [search]);

  const handleAddBook = async () => {
    if (!formData.title || !formData.author) {
      alert('Please fill in all required fields');
      return;
    }
    const result = await apiService.addBook({
      ...formData,
      totalCopies: Number(formData.totalCopies),
      availableCopies: Number(formData.totalCopies),
      status: 'AVAILABLE'
    });
    if (result.success) {
      setBooks([...books, result.data]);
      setFormData({ title: '', author: '', isbn: '', category: '', totalCopies: '', location: '' });
      setShowAddModal(false);
      alert('Book added successfully');
    }
  };

  const handleEditBook = async () => {
    if (!editingBookId) return;

    try {
      setSaving(true);
      const bookData = {
        title: editFormData.title.trim(),
        author: editFormData.author.trim(),
        isbn: editFormData.isbn.trim(),
        category: editFormData.category.trim(),
        totalCopies: Number(editFormData.totalCopies),
        availableCopies: Number(editFormData.totalCopies),
        location: editFormData.location.trim(),
        status: editFormData.status || 'AVAILABLE'
      };

      const result = await apiService.updateBook(editingBookId, bookData);
      if (result.success) {
        // Update the book in state
        setBooks(books.map(b => b.id === editingBookId ? result.data : b));
        setShowEditModal(false);
        setEditingBookId(null);
        setEditFormData({ title: '', author: '', isbn: '', category: '', totalCopies: '', location: '' });
        alert('Book updated successfully');
      } else {
        alert(result.message || 'Failed to update book');
      }
    } catch (err) {
      console.error('Edit book error:', err);
      alert('Failed to update book');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteBook = async () => {
    const result = await apiService.deleteBook(selectedBook.id);
    if (result.success) {
      setBooks(books.filter(b => b.id !== selectedBook.id));
      setShowDeleteModal(false);
      alert('Book deleted successfully');
    }
  };

  return (
    <div className="main-content">
      <div className="page-header">
        <div className="flex-between">
          <div>
            <h1>Book Inventory Management 📚</h1>
            <p>Maintain library catalogue, record acquisitions, and control physical stock.</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
            <span>➕</span> Add New Book
          </button>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="flex-between">
          <div style={{ position: 'relative', flex: 1 }}>
            <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', fontSize: '1rem' }}>
              🔍
            </span>
            <input
              type="text"
              placeholder="Search by title, author, category, or ISBN..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: '100%', paddingLeft: '2.75rem' }}
            />
          </div>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
            {books.length} titles listed
          </span>
        </div>
      </div>

      <div className="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>ISBN</th>
              <th>Category</th>
              <th>Total Copies</th>
              <th>Available</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map(book => (
              <tr key={book.id}>
                <td>
                  <strong>{book.title}</strong>
                </td>
                <td>{book.author}</td>
                <td>
                  <code>{book.isbn || 'N/A'}</code>
                </td>
                <td>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    padding: '0.2rem 0.5rem',
                    borderRadius: 'var(--radius-full)',
                    background: 'var(--primary-subtle)',
                    color: 'var(--primary-color)'
                  }}>
                    {book.category || 'General'}
                  </span>
                </td>
                <td>{book.totalCopies}</td>
                <td>
                  <strong style={{ color: Number(book.availableCopies) > 0 ? 'var(--color-success-text)' : 'var(--color-danger-text)' }}>
                    {book.availableCopies}
                  </strong>
                </td>
                <td>
                  <StatusBadge status={book.status} />
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => {
                        setSelectedBook(book);
                        setShowDeleteModal(true);
                      }}
                    >
                      Delete
                    </button>
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => {
                        setEditingBookId(book.id);
                        setEditFormData({ ...book });
                        setShowEditModal(true);
                      }}
                    >
                      Edit
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Book Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '580px' }}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>📚</span>
                <h2>Add Book to Inventory</h2>
              </div>
              <button className="modal-close" onClick={() => setShowAddModal(false)}>×</button>
            </div>

            <div className="modal-body">
              <div className="grid grid-2" style={{ gap: '1rem' }}>
                <div className="form-group">
                  <label>Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Distributed Systems Principles"
                  />
                </div>
                <div className="form-group">
                  <label>Author *</label>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    placeholder="e.g. Andrew S. Tanenbaum"
                  />
                </div>
              </div>

              <div className="grid grid-2" style={{ gap: '1rem' }}>
                <div className="form-group">
                  <label>ISBN Number</label>
                  <input
                    type="text"
                    value={formData.isbn}
                    onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
                    placeholder="978-0132143011"
                  />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    placeholder="Computer Science"
                  />
                </div>
              </div>

              <div className="grid grid-2" style={{ gap: '1rem' }}>
                <div className="form-group">
                  <label>Total Copy Quantity</label>
                  <input
                    type="number"
                    value={formData.totalCopies}
                    onChange={(e) => setFormData({ ...formData, totalCopies: e.target.value })}
                    placeholder="10"
                  />
                </div>
                <div className="form-group">
                  <label>Shelf Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="Stack B-4"
                  />
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowAddModal(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={handleAddBook}>
                Add Book
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      <Modal
        isOpen={showDeleteModal}
        title="Delete Book"
        message={`Are you sure you want to delete "${selectedBook?.title}" from the active catalogue? This action cannot be undone.`}
        confirmText="Delete Book"
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteBook}
        isDanger={true}
      />
    </div>
  );
}
