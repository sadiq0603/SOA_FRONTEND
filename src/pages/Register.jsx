import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import apiService from '../services/api';

export default function Register({ onLogin: _onLogin }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    studentId: '',
    department: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.studentId.trim()) {
      newErrors.studentId = 'Student ID is required';
    }

    if (!formData.department) {
      newErrors.department = 'Department is required';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const result = await apiService.registerUser({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        role: 'STUDENT'
      });

      if (!result.success) {
        setErrors({ submit: result.message || 'Registration failed' });
        return;
      }

      alert('Registration successful! Please login with your new account.');
      navigate('/login');
    } catch (error) {
      console.error('Registration error:', error);
      setErrors({ submit: error.message || 'Unable to connect to the server.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bibliotech-auth-page">
      <div className="bibliotech-auth-layout register-layout">
        <div className="bibliotech-auth-illustration">
          <div className="illustration-backdrop" />

          <button className="back-link-btn" onClick={() => navigate('/')}>
            ← Back to home
          </button>

          <div className="brand-inline">
            <div className="brand-icon">📚</div>
            <span>Bibliotech</span>
          </div>

          <h2>
            Join the
            <span>community.</span>
          </h2>

          <p>
            Create an account to organize books, borrow faster, and manage library access across the campus.
          </p>

          <div className="auth-benefits" aria-label="Member benefits">
            <span>Instant borrowing access</span>
            <span>Track due dates & fines</span>
            <span>Personal digital profile</span>
          </div>
        </div>

        <div className="bibliotech-auth-card-wrap">
          <div className="bibliotech-auth-card dark-card">
            <h1>Create Account</h1>
            <p className="subheading">Register your academic library profile</p>

            {errors.submit && <div className="error-message">{errors.submit}</div>}

            <form onSubmit={handleSubmit} className="auth-form auth-form-wide">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  disabled={loading}
                />
                {errors.name && <span className="error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="student@college.edu"
                  disabled={loading}
                />
                {errors.email && <span className="error">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label>Student ID</label>
                <input
                  type="text"
                  name="studentId"
                  value={formData.studentId}
                  onChange={handleChange}
                  placeholder="CS001"
                  disabled={loading}
                />
                {errors.studentId && <span className="error">{errors.studentId}</span>}
              </div>

              <div className="form-group">
                <label>Department</label>
                <select name="department" value={formData.department} onChange={handleChange} disabled={loading}>
                  <option value="">Select Department</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Mechanical">Mechanical</option>
                  <option value="Civil">Civil</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="Physics">Physics</option>
                </select>
                {errors.department && <span className="error">{errors.department}</span>}
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  disabled={loading}
                />
                {errors.password && <span className="error">{errors.password}</span>}
              </div>

              <div className="form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  disabled={loading}
                />
                {errors.confirmPassword && <span className="error">{errors.confirmPassword}</span>}
              </div>

              <button type="submit" className="auth-submit" disabled={loading}>
                {loading ? 'Creating account...' : 'Create Account'}
              </button>
            </form>

            <div className="auth-footer">
              <span>Already have an account?</span>
              <Link to="/login">Login</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
