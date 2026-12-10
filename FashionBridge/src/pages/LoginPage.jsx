import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, clearAuthError } from '../redux/slices/authSlice';
import { addToast } from '../redux/slices/uiSlice';
import { validateField } from '../services/validation';
import { Shirt, Mail, Lock, LogIn, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import '../styles/auth.css';

export const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
    if (error) {
      dispatch(clearAuthError());
    }
  };

  const validate = () => {
    const errs = {};
    const emailErr = validateField('email', formData.email);
    const passErr = validateField('password', formData.password);

    if (emailErr) errs.email = emailErr;
    if (passErr) errs.password = passErr;

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const user = await dispatch(loginUser(formData)).unwrap();
      dispatch(addToast({ message: `Welcome back, ${user.name}!`, type: 'success' }));
      navigate('/products?category=all');
    } catch (err) {
      dispatch(addToast({ message: err || 'Login failed. Please check your credentials.', type: 'error' }));
    }
  };

  const handleQuickDemo = async (email, password) => {
    setFormData({ email, password });
    try {
      const user = await dispatch(loginUser({ email, password })).unwrap();
      dispatch(addToast({ message: `Signed in as ${user.name}!`, type: 'success' }));
      navigate('/products?category=all');
    } catch (err) {}
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card">
        <div className="auth-header">
          <Link to="/" className="auth-logo-badge">
            <Shirt size={24} color="var(--color-accent-dark)" />
            FashionBridge
          </Link>
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Sign in to manage your orders, bag, and wishlist</p>
        </div>

        <div className="auth-tabs">
          <button type="button" className="auth-tab-btn active">
            Sign In
          </button>
          <Link to="/register" className="auth-tab-btn">
            Create Account
          </Link>
        </div>

        {error && (
          <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">
              <span>Email Address</span>
              <span className="form-hint">Regex Validated</span>
            </label>
            <input
              type="email"
              placeholder="name@example.com"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className={`form-input ${errors.email ? 'is-invalid' : formData.email ? 'is-valid' : ''}`}
            />
            {errors.email && <span className="form-error-msg">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">
              <span>Password</span>
              <span className="form-hint">Min 8 chars, 1 Upper, 1 Special</span>
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              className={`form-input ${errors.password ? 'is-invalid' : formData.password ? 'is-valid' : ''}`}
            />
            {errors.password && <span className="form-error-msg">{errors.password}</span>}
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-full btn-lg"
            disabled={loading}
            style={{ marginTop: '0.5rem' }}
          >
            {loading ? 'Authenticating...' : 'Sign In To FashionBridge'}
          </button>
        </form>

        <div className="demo-accounts-box">
          <div className="demo-accounts-title">Quick Demo Sign-In Credentials</div>
          <div className="demo-accounts-btns">
            <button
              type="button"
              className="demo-login-btn"
              onClick={() => handleQuickDemo('sarah@example.com', 'Password123!')}
            >
              Sign In as Sarah (User)
            </button>
            <button
              type="button"
              className="demo-login-btn"
              onClick={() => handleQuickDemo('alex@example.com', 'AdminPassword123!')}
            >
              Sign In as Alex (Admin)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
