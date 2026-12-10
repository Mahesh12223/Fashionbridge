import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToast } from '../../redux/slices/uiSlice';
import { validateField } from '../../services/validation';
import {
  Shirt,
  Truck,
  RotateCcw,
  ShieldCheck,
  Headphones,
  ArrowRight,
  Share2,
  Globe,
  MessageCircle,
  CreditCard
} from 'lucide-react';
import '../../styles/footer.css';

export const Footer = () => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const err = validateField('email', email);
    if (err) {
      setError(err);
      return;
    }

    setError(null);
    setEmail('');
    dispatch(
      addToast({
        message: 'Thank you for subscribing to FashionBridge Style Insider!',
        type: 'success'
      })
    );
  };

  return (
    <footer className="site-footer">
      <div className="container">
        {/* Value Perks Bar */}
        <div className="footer-perks-bar">
          <div className="perk-item">
            <div className="perk-icon">
              <Truck size={22} />
            </div>
            <div className="perk-info">
              <h5>Free Express Shipping</h5>
              <p>On all domestic orders over $100</p>
            </div>
          </div>

          <div className="perk-item">
            <div className="perk-icon">
              <RotateCcw size={22} />
            </div>
            <div className="perk-info">
              <h5>30-Day Easy Returns</h5>
              <p>Hassle-free exchanges and returns</p>
            </div>
          </div>

          <div className="perk-item">
            <div className="perk-icon">
              <ShieldCheck size={22} />
            </div>
            <div className="perk-info">
              <h5>100% Authentic Apparel</h5>
              <p>Hand-curated fabrics and materials</p>
            </div>
          </div>

          <div className="perk-item">
            <div className="perk-icon">
              <Headphones size={22} />
            </div>
            <div className="perk-info">
              <h5>24/7 Style Advisory</h5>
              <p>Dedicated personal styling support</p>
            </div>
          </div>
        </div>

        {/* Top Grid */}
        <div className="footer-top-grid">
          {/* Brand Info */}
          <div className="footer-brand">
            <h3>
              <Shirt size={28} color="var(--color-accent)" />
              Fashion<span>Bridge</span>
            </h3>
            <p>
              Redefining everyday elegance. Handcrafted collections designed for the contemporary wardrobe across Men's, Women's, Kids' apparel, and luxury accessories.
            </p>
            <div style={{ display: 'flex', gap: '1rem', color: '#94a3b8' }}>
              <a href="#instagram" aria-label="Instagram" style={{ color: 'inherit' }}>
                <Share2 size={20} />
              </a>
              <a href="#facebook" aria-label="Community" style={{ color: 'inherit' }}>
                <Globe size={20} />
              </a>
              <a href="#chat" aria-label="Support" style={{ color: 'inherit' }}>
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="footer-heading">Collections</h4>
            <div className="footer-links">
              <Link to="/products?category=men" className="footer-link">Men's Tailoring & Casuals</Link>
              <Link to="/products?category=women" className="footer-link">Women's Dresses & Outerwear</Link>
              <Link to="/products?category=kids" className="footer-link">Kids' Organic Essentials</Link>
              <Link to="/products?category=accessories" className="footer-link">Luxury Accessories & Leather</Link>
              <Link to="/products?category=all" className="footer-link">New Arrivals 2026</Link>
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="footer-heading">Client Care</h4>
            <div className="footer-links">
              <Link to="/orders" className="footer-link">Track Your Order</Link>
              <Link to="/wishlist" className="footer-link">Saved Wishlist</Link>
              <Link to="/cart" className="footer-link">Shopping Bag</Link>
              <a href="#size-guide" className="footer-link">Size & Fit Guide</a>
              <a href="#support" className="footer-link">Shipping & Returns</a>
            </div>
          </div>

          {/* Newsletter Subscribe */}
          <div className="newsletter-box">
            <h4 className="footer-heading">Style Insider</h4>
            <p>
              Subscribe to receive exclusive access to private drops, lookbooks, and 20% off your first order.
            </p>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <div className="newsletter-input-group">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="newsletter-input"
                />
                <button type="submit" className="btn btn-accent btn-sm">
                  Join <ArrowRight size={14} />
                </button>
              </div>
              {error && <span style={{ color: '#f87171', fontSize: '0.78rem' }}>{error}</span>}
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© 2026 FashionBridge Inc. All rights reserved. Premium Apparel Platform.</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#64748b' }}>
              <CreditCard size={18} /> Encrypted SSL Checkout
            </span>
            <a href="#terms">Terms & Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
