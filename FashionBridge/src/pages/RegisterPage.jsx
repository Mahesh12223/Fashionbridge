import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, clearAuthError } from '../redux/slices/authSlice';
import { addToast } from '../redux/slices/uiSlice';
import { validateField, checkPasswordStrength } from '../services/validation';
import { Shirt, User, Mail, Phone, Lock, CheckCircle2, AlertCircle } from 'lucide-react';
import '../styles/auth.css';

export const RegisterPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});
  const [agreeTerms, setAgreeTerms] = useState(true);

  const passwordStrength = checkPasswordStrength(formData.password);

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
    const nameErr = validateField('name', formData.name);
    const emailErr = validateField('email', formData.email);
    const phoneErr = validateField('phone', formData.phone);
    const passErr = validateField('password', formData.password);

    if (nameErr) errs.name = nameErr;
    if (emailErr) errs.email = emailErr;
    if (phoneErr) errs.phone = phoneErr;
    if (passErr) errs.password = passErr;

    if (formData.password !== formData.confirmPassword) {
      errs.confirmPassword = 'Passwords do not match.';
    }

    if (!agreeTerms) {
      errs.terms = 'You must agree to the Terms of Service.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const user = await dispatch(
        registerUser({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          role: 'user'
        })
      ).unwrap();

      dispatch(addToast({ message: `Welcome to FashionBridge, ${user.name}!`, type: 'success' }));
      navigate('/products?category=all');
    } catch (err) {
      dispatch(addToast({ message: err || 'Registration failed.', type: 'error' }));
    }
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card">
        <div className="auth-header">
          <Link to="/" className="auth-logo-badge">
            <Shirt size={24} color="var(--color-accent-dark)" />
            FashionBridge
          </Link>
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-subtitle">Join FashionBridge for curated couture and personalized privileges</p>
        </div>

        <div className="auth-tabs">
          <Link to="/login" className="auth-tab-btn">
            Sign In
          </Link>
          <button type="button" className="auth-tab-btn active">
            Create Account
          </button>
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
              <span>Full Name</span>
              <span className="form-hint">Regex: Alphabetic 2-40 chars</span>
            </label>
            <input
              type="text"
              placeholder="e.g. David Miller"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className={`form-input ${errors.name ? 'is-invalid' : formData.name ? 'is-valid' : ''}`}
            />
            {errors.name && <span className="form-error-msg">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">
              <span>Email Address</span>
              <span className="form-hint">Regex: Valid Email RFC</span>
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
              <span>Phone Number</span>
              <span className="form-hint">Regex: 10 Digits</span>
            </label>
            <input
              type="tel"
              placeholder="9876543210"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className={`form-input ${errors.phone ? 'is-invalid' : formData.phone ? 'is-valid' : ''}`}
            />
            {errors.phone && <span className="form-error-msg">{errors.phone}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">
              <span>Password</span>
              <span className="form-hint">Uppercase, Lowercase, Digit, Symbol</span>
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              className={`form-input ${errors.password ? 'is-invalid' : formData.password ? 'is-valid' : ''}`}
            />

            {formData.password && (
              <div className="password-strength-box">
                <div className="strength-bar-track">
                  <div
                    className="strength-bar-fill"
                    style={{
                      width: `${(passwordStrength.score / 4) * 100}%`,
                      backgroundColor: passwordStrength.color
                    }}
                  />
                </div>
                <div className="strength-label-text">
                  <span>Password Security:</span>
                  <b style={{ color: passwordStrength.color }}>{passwordStrength.label}</b>
                </div>
              </div>
            )}

            {errors.password && <span className="form-error-msg">{errors.password}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
              className={`form-input ${errors.confirmPassword ? 'is-invalid' : ''}`}
            />
            {errors.confirmPassword && <span className="form-error-msg">{errors.confirmPassword}</span>}
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--color-text-muted)', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                style={{ accentColor: 'var(--color-primary)' }}
              />
              <span>I agree to FashionBridge's Terms of Service & Privacy Policy</span>
            </label>
            {errors.terms && <span className="form-error-msg">{errors.terms}</span>}
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-full btn-lg"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Complete Registration'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
