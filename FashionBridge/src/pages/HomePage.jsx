import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ProductCard from '../components/products/ProductCard';
import { ArrowRight, Sparkles, Tag, ShieldCheck, TrendingUp, Compass } from 'lucide-react';
import '../styles/home.css';

export const HomePage = () => {
  const products = useSelector((state) => state.products.items);

  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 4);
  const trendingProducts = products.filter((p) => p.isTrending).slice(0, 4);

  return (
    <div className="home-page">
      {/* Hero Banner */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <span className="hero-badge">
              <Sparkles size={14} style={{ display: 'inline', marginRight: '6px' }} />
              2026 Spring / Summer Edition
            </span>
            <h1 className="hero-title">
              Crafted For Distinction & Modern Grace
            </h1>
            <p className="hero-description">
              Explore exquisite tailoring, breezy organic cottons, and artisan leather accessories. Designed to elevate your everyday silhouette.
            </p>
            <div className="hero-actions">
              <Link to="/products?category=all" className="btn btn-accent btn-lg">
                Explore All Apparel <ArrowRight size={18} />
              </Link>
              <Link to="/products?category=women" className="btn btn-outline btn-lg" style={{ color: '#ffffff', borderColor: '#ffffff' }}>
                Women's Collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Category Spotlight Cards */}
      <section className="categories-section">
        <div className="container">
          <div className="section-title-wrapper">
            <span className="section-subtitle">Curated Categories</span>
            <h2 className="section-title">Shop By Department</h2>
          </div>

          <div className="category-grid">
            {/* Men's */}
            <Link to="/products?category=men" className="category-card">
              <img
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80"
                alt="Men's Apparel"
                className="category-card-img"
              />
              <div className="category-card-overlay">
                <span className="category-card-tag">Sophisticated</span>
                <h3 className="category-card-title">Men's Apparel</h3>
                <span className="category-card-link">
                  View Collection <ArrowRight size={16} />
                </span>
              </div>
            </Link>

            {/* Women's */}
            <Link to="/products?category=women" className="category-card">
              <img
                src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80"
                alt="Women's Apparel"
                className="category-card-img"
              />
              <div className="category-card-overlay">
                <span className="category-card-tag">Effortless Elegance</span>
                <h3 className="category-card-title">Women's Apparel</h3>
                <span className="category-card-link">
                  View Collection <ArrowRight size={16} />
                </span>
              </div>
            </Link>

            {/* Kids */}
            <Link to="/products?category=kids" className="category-card">
              <img
                src="https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80"
                alt="Kids' Apparel"
                className="category-card-img"
              />
              <div className="category-card-overlay">
                <span className="category-card-tag">Playful & Pure</span>
                <h3 className="category-card-title">Kids' Apparel</h3>
                <span className="category-card-link">
                  View Collection <ArrowRight size={16} />
                </span>
              </div>
            </Link>

            {/* Accessories */}
            <Link to="/products?category=accessories" className="category-card">
              <img
                src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80"
                alt="Fashion Accessories"
                className="category-card-img"
              />
              <div className="category-card-overlay">
                <span className="category-card-tag">Luxury Accents</span>
                <h3 className="category-card-title">Accessories</h3>
                <span className="category-card-link">
                  View Collection <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Apparel Showcase */}
      <section style={{ padding: '3.5rem 0', backgroundColor: '#ffffff', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="section-subtitle">Editor's Choice</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 0 }}>
                Featured Creations
              </h2>
            </div>
            <Link to="/products?category=all" className="btn btn-outline btn-sm">
              View All Products <ArrowRight size={16} />
            </Link>
          </div>

          <div className="products-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Discount Banner */}
      <div className="container">
        <div className="promo-banner">
          <div className="promo-banner-content">
            <span className="promo-banner-tag">
              <Tag size={16} style={{ display: 'inline', marginRight: '6px' }} />
              Limited Time Privilege
            </span>
            <h2 className="promo-banner-title">
              Enjoy 20% Off Your Next Statement Piece
            </h2>
            <p className="promo-banner-text">
              Use promotional code at checkout to unlock exclusive introductory pricing across all seasonal apparel and handcrafted leather goods.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <Link to="/products?category=all" className="btn btn-accent">
                Shop The Drop Now
              </Link>
              <div className="promo-code-pill">
                CODE: <b>FASHION20</b>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trending Apparel Showcase */}
      <section style={{ padding: '2rem 0 5rem' }}>
        <div className="container">
          <div className="section-title-wrapper">
            <span className="section-subtitle">What Everyone's Wearing</span>
            <h2 className="section-title">Trending This Week</h2>
          </div>

          <div className="products-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
