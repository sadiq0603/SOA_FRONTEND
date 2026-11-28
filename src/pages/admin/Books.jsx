import { useEffect, useState } from 'react';
import Modal from '../../components/Modal';
import StatusBadge from '../../components/StatusBadge';
import apiService from '../../services/api';

export default function AdminBooks() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [editingBookId, setEditingBookId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    totalCopies: '',
    location: '',
    description: ''
  });
  const [editFormData, setEditFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    totalCopies: '',
    location: '',
    description: '',
    status: ''
  });

  const loadBooks = async () => {
    try {
      setLoading(true);
      setError('');
      const result = await apiService.getBooks({ search });
      if (result.success) {
        setBooks(Array.isArray(result.data) ? result.data : []);
      } else {
        setError(result.message || 'Failed to load books');
      }
    } catch (err) {
      console.error('Failed to load books:', err);
      setError('Unable to load books');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBooks();
  }, [search]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const resetForm = () => {
    setFormData({
      title: '',
      author: '',
      isbn: '',
      category: '',
      totalCopies: '',
      location: '',
      description: ''
    });
  };

  const handleAddBook = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert('Please enter the book title');
      return;
    }

    if (!formData.author.trim()) {
      alert('Please enter the author name');
      return;
    }

    if (!formData.totalCopies || Number(formData.totalCopies) <= 0) {
      alert('Please enter a valid number of copies');
      return;
    }

    try {
      setSaving(true);
      const totalCopies = Number(formData.totalCopies);
      const bookData = {
        title: formData.title.trim(),
        author: formData.author.trim(),
        isbn: formData.isbn.trim(),
        category: formData.category.trim(),
        totalCopies: totalCopies,
        availableCopies: totalCopies,
        location: formData.location.trim(),
        description: formData.description.trim(),
        status: 'AVAILABLE'
      };

      const result = await apiService.addBook(bookData);
      if (result.success) {
        alert('Book added successfully!');
        resetForm();
        setShowAddModal(false);
        await loadBooks();
      } else {
        alert(result.message || 'Failed to add book');
      }
    } catch (err) {
      console.error('Add book error:', err);
      alert('Failed to add book');
    } finally {
      setSaving(false);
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
        description: editFormData.description.trim(),
        status: editFormData.status || 'AVAILABLE'
      };

      const result = await apiService.updateBook(editingBookId, bookData);
      if (result.success) {
        setBooks(prev => prev.map(b => b.id === editingBookId ? result.data : b));
        setShowEditModal(false);
        setEditingBookId(null);
        setEditFormData({ title: '', author: '', isbn: '', category: '', totalCopies: '', location: '' });
        alert('Book updated successfully');
      } else {
        alert(result.message || 'Failed to update book');
      }
    } catch (err) {
      console.error('Update book error:', err);
      alert('Failed to update book');
    } finally {
      setSaving(false);
    }
  };

  
  const handleDeleteBook = async () => {
    if (!selectedBook?.id) return;
    try {
      const result = await apiService.deleteBook(selectedBook.id);
      if (result.success) {
        setBooks(prev => prev.filter(b => b.id !== selectedBook.id));
        setShowDeleteModal(false);
        alert('Book deleted successfully');
      } else {
        alert(result.message || 'Failed to delete book');
      }
    } catch (err) {
      console.error('Delete book error:', err);
      alert('Failed to delete book');
    }
  };

  const totalTitles = books.length;
  const totalVolumeCopies = books.reduce((acc, b) => acc + Number(b.totalCopies || 0), 0);
  const totalAvailable = books.reduce((acc, b) => acc + Number(b.availableCopies || 0), 0);

  return (
    <div className="main-content">
      <div className="page-header">
        <div className="flex-between">
          <div>
            <h1>Catalogue Administration 📚</h1>
            <p>System catalogue inventory, volume acquisition, shelf allocations, and item lifecycle.</p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => {
              resetForm();
              setShowAddModal(true);
            }}
          >
            <span>➕</span> Add New Title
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
              placeholder="Search books by title, author, category, or ISBN..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: '100%', paddingLeft: '2.75rem' }}
            />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', whiteSpace: 'nowrap' }}>
            <span className="badge available">{totalTitles} Titles</span>
            <span className="badge active">{totalAvailable}/{totalVolumeCopies} Available</span>
          </div>
        </div>
      </div>

      {error && (
        <div className="error-message">
          <span>⚠️</span> {error}
        </div>
      )}

      {loading ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔄</div>
          <p>Querying repository catalogue...</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Resource Title</th>
                <th>Author</th>
                <th>ISBN</th>
                <th>Category</th>
                <th>Total Stock</th>
                <th>Available</th>
                <th>On Loan</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.length === 0 ? (
                <tr>
                  <td colSpan="9" style={{ textAlign: 'center', padding: '3rem' }}>
                    <div className="empty-state-icon" style={{ margin: '0 auto 1rem' }}>📭</div>
                    No catalogue records found.
                  </td>
                </tr>
              ) : (
                books.map(book => {
                  const totalCopies = Number(book.totalCopies || 0);
                  const availableCopies = Number(book.availableCopies || 0);
                  const issuedCopies = Math.max(0, totalCopies - availableCopies);

                  return (
                    <tr key={book.id}>
                      <td>
                        <strong>{book.title}</strong>
                      </td>
                      <td>{book.author || '-'}</td>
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
                      <td>{totalCopies}</td>
                      <td>
                        <strong style={{ color: availableCopies > 0 ? 'var(--color-success-text)' : 'var(--color-danger-text)' }}>
                          {availableCopies}
                        </strong>
                      </td>
                      <td>{issuedCopies}</td>
                      <td>
                        <StatusBadge status={book.status || 'AVAILABLE'} />
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => {
                              setEditingBookId(book.id);
                              setEditFormData({ ...book });
                              setShowEditModal(true);
                            }}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => {
                              setSelectedBook(book);
                              setShowDeleteModal(true);
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* ADD BOOK MODAL */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '620px' }}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>📚</span>
                <h2>Acquire & Catalog New Title</h2>
              </div>
              <button className="modal-close" onClick={() => setShowAddModal(false)}>×</button>
            </div>

            <form onSubmit={handleAddBook}>
              <div className="modal-body">
                <div className="grid grid-2" style={{ gap: '1rem' }}>
                  <div className="form-group">
                    <label>Book Title *</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="e.g. Design Patterns in Enterprise SOA"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Author *</label>
                    <input
                      type="text"
                      name="author"
                      value={formData.author}
                      onChange={handleChange}
                      placeholder="e.g. Erich Gamma, Richard Helm"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-2" style={{ gap: '1rem' }}>
                  <div className="form-group">
                    <label>ISBN Number</label>
                    <input
                      type="text"
                      name="isbn"
                      value={formData.isbn}
                      onChange={handleChange}
                      placeholder="978-0201633610"
                    />
                  </div>
                  <div className="form-group">
                    <label>Subject / Category</label>
                    <input
                      type="text"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      placeholder="Computer Science"
                    />
                  </div>
                </div>

                <div className="grid grid-2" style={{ gap: '1rem' }}>
                  <div className="form-group">
                    <label>Total Physical Copies *</label>
                    <input
                      type="number"
                      name="totalCopies"
                      value={formData.totalCopies}
                      onChange={handleChange}
                      placeholder="15"
                      min="1"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Shelf Location</label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="Bay 3 - Tier 2"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Abstract / Synopsis</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Brief description of book contents and syllabus relevance..."
                    rows={3}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={saving}
                >
                  {saving ? 'Registering...' : 'Save & Catalog'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT BOOK MODAL */}
      {showEditModal && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '620px' }}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>✏️</span>
                <h2>Edit Book Details</h2>
              </div>
              <button className="modal-close" onClick={() => setShowEditModal(false)}>×</button>
            </div>

            <div className="modal-body">
              <div className="grid grid-2" style={{ gap: '1rem' }}>
                <div className="form-group">
                  <label>Book Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={editFormData.title}
                    onChange={(e) => setEditFormData({ ...editFormData, title: e.target.value })}
                    placeholder="e.g. Design Patterns in Enterprise SOA"
                  />
                </div>
                <div className="form-group">
                  <label>Author *</label>
                  <input
                    type="text"
                    name="author"
                    value={editFormData.author}
                    onChange={(e) => setEditFormData({ ...editFormData, author: e.target.value })}
                    placeholder="e.g. Erich Gamma, Richard Helm"
                  />
                </div>
              </div>

              <div className="grid grid-2" style={{ gap: '1rem' }}>
                <div className="form-group">
                  <label>ISBN Number</label>
                  <input
                    type="text"
                    name="isbn"
                    value={editFormData.isbn}
                    onChange={(e) => setEditFormData({ ...editFormData, isbn: e.target.value })}
                    placeholder="978-0201633610"
                  />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <input
                    type="text"
                    name="category"
                    value={editFormData.category}
                    onChange={(e) => setEditFormData({ ...editFormData, category: e.target.value })}
                    placeholder="Computer Science"
                  />
                </div>
              </div>

              <div className="grid grid-2" style={{ gap: '1rem' }}>
                <div className="form-group">
                  <label>Total Physical Copies *</label>
                  <input
                    type="number"
                    name="totalCopies"
                    value={editFormData.totalCopies}
                    onChange={(e) => setEditFormData({ ...editFormData, totalCopies: e.target.value })}
                    placeholder="15"
                    min="1"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Shelf Location</label>
                  <input
                    type="text"
                    name="location"
                    value={editFormData.location}
                    onChange={(e) => setEditFormData({ ...editFormData, location: e.target.value })}
                    placeholder="Bay 3 - Tier 2"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Description / Synopsis</label>
                <textarea
                  name="description"
                  value={editFormData.description}
                  onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })}
                  placeholder="Brief description of book contents and syllabus relevance..."
                  rows={3}
                />
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={saving}
                >
                  {saving ? 'Saving...' : 'Update Book'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DELETE MODAL */}
      <Modal
        isOpen={showDeleteModal}
        title="Delete Catalogue Item"
        message={`Are you sure you want to permanently purge "${selectedBook?.title}" from the institutional database?`}
        confirmText="Confirm Delete"
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteBook}
        isDanger={true}
      />
    </div>
  );
}