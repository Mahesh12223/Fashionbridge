import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../redux/slices/authSlice';
import { toggleMobileMenu, closeMobileMenu, addToast } from '../../redux/slices/uiSlice';
import {
  ShoppingBag,
  Heart,
  User,
  Search,
  X,
  Menu,
  ChevronDown,
  Sparkles,
  Package,
  ShieldCheck,
  LogOut,
  Shirt
} from 'lucide-react';
import '../../styles/navbar.css';

export const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const cartTotalCount = useSelector((state) => state.cart.totalCount);
  const wishlistCount = useSelector((state) => state.wishlist.items.length);
  const products = useSelector((state) => state.products.items);
  const isMobileMenuOpen = useSelector((state) => state.ui.isMobileMenuOpen);

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);
  const searchRef = useRef(null);

  // Close menus on path change
  useEffect(() => {
    setIsUserMenuOpen(false);
    setIsSearchOpen(false);
    dispatch(closeMobileMenu());
  }, [location.pathname, dispatch]);

  // Click outside listener for dropdowns
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setIsUserMenuOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(addToast({ message: 'You have been signed out successfully.', type: 'info' }));
    setIsUserMenuOpen(false);
    navigate('/');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
    }
  };

  // Filter live search suggestions
  const searchSuggestions = searchQuery.trim().length > 1
    ? products.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.subCategory?.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const getUserInitials = (name) => {
    if (!name) return 'U';
    const parts = name.trim().split(' ');
    return parts.length > 1 ? (parts[0][0] + parts[1][0]).toUpperCase() : parts[0][0].toUpperCase();
  };

  return (
    <>
      {/* Top Announcement Ribbon */}
      <div className="announcement-bar">
        <span>
          ✨ Free Express Shipping on Orders Over <b>$100</b> | Use Code: <b>FASHION20</b> for 20% Off
        </span>
      </div>

      <header className="navbar-header">
        <div className="container nav-container">
          {/* Mobile Menu Toggle Button */}
          <button
            className="mobile-nav-toggle"
            onClick={() => dispatch(toggleMobileMenu())}
            aria-label="Toggle navigation menu"
          >
            <Menu size={26} />
          </button>

          {/* Brand Logo */}
          <Link to="/" className="brand-logo">
            <Shirt className="brand-logo-icon" />
            Fashion<span>Bridge</span>
          </Link>

          {/* Main Category Navigation Links */}
          <nav className="nav-categories" aria-label="Main categories">
            <NavLink to="/products?category=all" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              All Apparel
            </NavLink>
            <NavLink to="/products?category=men" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Men
            </NavLink>
            <NavLink to="/products?category=women" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Women
            </NavLink>
            <NavLink to="/products?category=kids" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Kids
            </NavLink>
            <NavLink to="/products?category=accessories" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Accessories
            </NavLink>
          </nav>

          {/* Search Bar with Live Auto-Suggest */}
          <div className="nav-search-wrapper" ref={searchRef}>
            <form onSubmit={handleSearchSubmit} className="search-input-box">
              <Search className="search-icon" />
              <input
                type="text"
                placeholder="Search apparel, dresses, blazers..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchOpen(true);
                }}
                onFocus={() => setIsSearchOpen(true)}
                className="search-input"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear-btn"
                  onClick={() => setSearchQuery('')}
                >
                  <X size={16} />
                </button>
              )}
            </form>

            {/* Live Autocomplete Dropdown */}
            {isSearchOpen && searchSuggestions.length > 0 && (
              <div className="search-dropdown">
                <div style={{ padding: '0.4rem 0.6rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>
                  Matching Apparel Items
                </div>
                {searchSuggestions.map((item) => (
                  <Link
                    key={item.id}
                    to={`/product/${item.id}`}
                    className="search-result-item"
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSearchQuery('');
                    }}
                  >
                    <img src={item.images?.[0]} alt={item.title} className="search-result-img" />
                    <div className="search-result-info">
                      <h4>{item.title}</h4>
                      <p>
                        ${item.price} • {item.category.toUpperCase()}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Action Icons: Wishlist, Cart, User Profile */}
          <div className="nav-actions">
            {/* Wishlist Link with live Badge */}
            <Link to="/wishlist" className="action-icon-btn" title="Saved Wishlist">
              <Heart size={22} />
              {wishlistCount > 0 && <span className="nav-badge-count">{wishlistCount}</span>}
            </Link>

            {/* Cart Link with live Badge */}
            <Link to="/cart" className="action-icon-btn" title="Shopping Bag">
              <ShoppingBag size={22} />
              {cartTotalCount > 0 && <span className="nav-badge-count">{cartTotalCount}</span>}
            </Link>

            {/* User Account / Profile Dynamic Greeting */}
            <div className="user-menu-container" ref={userMenuRef}>
              {isAuthenticated && user ? (
                <div>
                  <button
                    className="user-profile-btn"
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    aria-expanded={isUserMenuOpen}
                  >
                    <div className="user-avatar-initials">{getUserInitials(user.name)}</div>
                    <span className="user-greeting-name">{user.name.split(' ')[0]}</span>
                    <ChevronDown size={14} color="var(--color-text-muted)" />
                  </button>

                  {isUserMenuOpen && (
                    <div className="user-dropdown-menu">
                      <div className="user-dropdown-header">
                        <p>Signed in as</p>
                        <h5>{user.name}</h5>
                        <small style={{ color: 'var(--color-text-light)', fontSize: '0.75rem' }}>{user.email}</small>
                      </div>

                      <Link to="/profile" className="user-dropdown-item">
                        <User size={16} />
                        My Profile
                      </Link>

                      <Link to="/orders" className="user-dropdown-item">
                        <Package size={16} />
                        My Orders
                      </Link>

                      {user.role === 'admin' && (
                        <Link to="/admin" className="user-dropdown-item" style={{ color: 'var(--color-accent-dark)' }}>
                          <ShieldCheck size={16} />
                          Admin Dashboard (CRUD)
                        </Link>
                      )}

                      <button onClick={handleLogout} className="user-dropdown-item logout-btn">
                        <LogOut size={16} />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Link to="/login" className="btn btn-ghost btn-sm" style={{ fontWeight: 600 }}>
                    Sign In
                  </Link>
                  <Link to="/register" className="btn btn-primary btn-sm" style={{ padding: '0.45rem 0.9rem' }}>
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-drawer-overlay" onClick={() => dispatch(closeMobileMenu())}>
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-drawer-header">
              <Link to="/" className="brand-logo" onClick={() => dispatch(closeMobileMenu())}>
                <Shirt className="brand-logo-icon" />
                Fashion<span>Bridge</span>
              </Link>
              <button onClick={() => dispatch(closeMobileMenu())} style={{ color: 'var(--color-text-main)' }}>
                <X size={24} />
              </button>
            </div>

            <div className="mobile-drawer-content">
              {/* Mobile Search */}
              <form onSubmit={handleSearchSubmit} className="search-input-box" style={{ marginBottom: '1rem' }}>
                <Search className="search-icon" />
                <input
                  type="text"
                  placeholder="Search apparel..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
              </form>

              {/* User greeting if authenticated */}
              {isAuthenticated && user && (
                <div style={{ padding: '0.75rem', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-sm)' }}>
                  <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>Welcome back,</span>
                  <div style={{ fontWeight: 700, color: 'var(--color-primary)' }}>{user.name}</div>
                </div>
              )}

              <NavLink to="/products?category=all" className="mobile-nav-link">
                All Collections
              </NavLink>
              <NavLink to="/products?category=men" className="mobile-nav-link">
                Men's Apparel
              </NavLink>
              <NavLink to="/products?category=women" className="mobile-nav-link">
                Women's Apparel
              </NavLink>
              <NavLink to="/products?category=kids" className="mobile-nav-link">
                Kids' Apparel
              </NavLink>
              <NavLink to="/products?category=accessories" className="mobile-nav-link">
                Fashion Accessories
              </NavLink>

              <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1rem', marginTop: 'auto' }}>
                {isAuthenticated ? (
                  <>
                    <Link to="/orders" className="mobile-nav-link">
                      Order History
                    </Link>
                    <Link to="/profile" className="mobile-nav-link">
                      Account Profile
                    </Link>
                    {user?.role === 'admin' && (
                      <Link to="/admin" className="mobile-nav-link" style={{ color: 'var(--color-accent-dark)' }}>
                        Admin Inventory (CRUD)
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="btn btn-outline btn-full btn-sm"
                      style={{ marginTop: '1rem', color: 'var(--color-error)', borderColor: 'var(--color-error)' }}
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <Link to="/login" className="btn btn-outline btn-full">
                      Sign In
                    </Link>
                    <Link to="/register" className="btn btn-primary btn-full">
                      Create Account
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
