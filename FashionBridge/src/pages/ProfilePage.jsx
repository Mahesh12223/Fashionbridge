import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateUserProfile, logout } from '../redux/slices/authSlice';
import { addToast } from '../redux/slices/uiSlice';
import { validateField } from '../services/validation';
import { User, Mail, Phone, MapPin, Package, Heart, LogOut, Check } from 'lucide-react';
import '../styles/profile.css';

export const ProfilePage = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zipCode: user?.address?.zipCode || ''
  });

  const [errors, setErrors] = useState({});

  const handleUpdate = (e) => {
    e.preventDefault();
    const nameErr = validateField('name', formData.name);
    const emailErr = validateField('email', formData.email);
    const phoneErr = formData.phone ? validateField('phone', formData.phone) : null;

    if (nameErr || emailErr || phoneErr) {
      setErrors({ name: nameErr, email: emailErr, phone: phoneErr });
      return;
    }

    dispatch(
      updateUserProfile({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: {
          street: formData.street,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode
        }
      })
    );

    dispatch(addToast({ message: 'Profile details updated successfully!', type: 'success' }));
  };

  const getUserInitials = (name) => {
    if (!name) return 'U';
    const parts = name.trim().split(' ');
    return parts.length > 1 ? (parts[0][0] + parts[1][0]).toUpperCase() : parts[0][0].toUpperCase();
  };

  return (
    <div className="profile-page">
      <div className="container">
        <h1 className="profile-page-title">My Account</h1>

        <div className="profile-layout">
          {/* Sidebar Card */}
          <div className="profile-sidebar-card">
            <div className="profile-avatar-large">{getUserInitials(user?.name)}</div>
            <h3 className="profile-sidebar-name">{user?.name || 'Guest User'}</h3>
            <p className="profile-sidebar-email">{user?.email || 'guest@example.com'}</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ backgroundColor: 'var(--color-surface)', padding: '0.75rem', borderRadius: 'var(--radius-xs)' }}>
                <b style={{ fontSize: '1.2rem', color: 'var(--color-primary)' }}>{cartItems.length}</b>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', margin: 0 }}>In Bag</p>
              </div>
              <div style={{ backgroundColor: 'var(--color-surface)', padding: '0.75rem', borderRadius: 'var(--radius-xs)' }}>
                <b style={{ fontSize: '1.2rem', color: 'var(--color-primary)' }}>{wishlistItems.length}</b>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', margin: 0 }}>Saved</p>
              </div>
            </div>

            <div className="profile-sidebar-nav">
              <button
                type="button"
                className="profile-nav-btn"
                onClick={() => dispatch(logout())}
                style={{ color: 'var(--color-error)' }}
              >
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          </div>

          {/* Main Edit Form */}
          <div className="profile-main-card">
            <h3 className="profile-card-heading">Personal Information & Address</h3>

            <form onSubmit={handleUpdate}>
              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`form-input ${errors.name ? 'is-invalid' : ''}`}
                  />
                  {errors.name && <span className="form-error-msg">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`form-input ${errors.email ? 'is-invalid' : ''}`}
                  />
                  {errors.email && <span className="form-error-msg">{errors.email}</span>}
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="e.g. 9876543210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`form-input ${errors.phone ? 'is-invalid' : ''}`}
                  />
                  {errors.phone && <span className="form-error-msg">{errors.phone}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Street Address</label>
                  <input
                    type="text"
                    value={formData.street}
                    onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-row-3">
                <div className="form-group">
                  <label className="form-label">City</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">State</label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Zip Code</label>
                  <input
                    type="text"
                    value={formData.zipCode}
                    onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                <Check size={16} /> Save Profile Changes
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
