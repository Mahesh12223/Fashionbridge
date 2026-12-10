import React, { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setCategory, setSortBy, resetFilters } from '../redux/slices/productsSlice';
import ProductCard from '../components/products/ProductCard';
import ProductFilters from '../components/products/ProductFilters';
import { Shirt, SearchX, ArrowUpDown } from 'lucide-react';
import '../styles/products.css';

export const ProductsPage = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const categoryParam = searchParams.get('category') || 'all';
  const queryParam = searchParams.get('q') || '';

  const { items: products, filters, loading } = useSelector((state) => state.products);

  // Sync category param with Redux
  useEffect(() => {
    dispatch(setCategory(categoryParam));
  }, [categoryParam, dispatch]);

  const handleCategorySwitch = (cat) => {
    if (cat === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
    dispatch(setCategory(cat));
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter
      if (filters.category !== 'all' && p.category.toLowerCase() !== filters.category.toLowerCase()) {
        return false;
      }

      // Search query filter (from URL or store)
      const q = queryParam || filters.searchQuery;
      if (q) {
        const queryLower = q.toLowerCase();
        const matchTitle = p.title.toLowerCase().includes(queryLower);
        const matchDesc = p.description.toLowerCase().includes(queryLower);
        const matchSub = p.subCategory?.toLowerCase().includes(queryLower);
        if (!matchTitle && !matchDesc && !matchSub) return false;
      }

      // Price filter
      if (p.price > filters.priceRange[1]) {
        return false;
      }

      // Size filter
      if (filters.selectedSizes.length > 0) {
        const hasSize = p.sizes?.some((s) => filters.selectedSizes.includes(s));
        if (!hasSize) return false;
      }

      // Color filter
      if (filters.selectedColors.length > 0) {
        const hasColor = p.colors?.some((c) =>
          filters.selectedColors.some((fc) => c.toLowerCase().includes(fc.toLowerCase()))
        );
        if (!hasColor) return false;
      }

      // Rating filter
      if (filters.minRating > 0 && p.rating < filters.minRating) {
        return false;
      }

      // In stock
      if (filters.inStockOnly && !p.inStock) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
          return b.id.localeCompare(a.id);
        case 'featured':
        default:
          return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      }
    });
  }, [products, filters, queryParam]);

  const getPageTitle = () => {
    if (queryParam) return `Search Results for "${queryParam}"`;
    switch (filters.category) {
      case 'men':
        return "Men's Apparel & Tailoring";
      case 'women':
        return "Women's Apparel & Couture";
      case 'kids':
        return "Kids' Apparel & Essentials";
      case 'accessories':
        return 'Luxury Bags, Watches & Accessories';
      default:
        return 'All Apparel & Collections';
    }
  };

  return (
    <div className="products-page">
      {/* Header Banner */}
      <div className="products-page-header">
        <div className="container">
          <h1 className="products-header-title">{getPageTitle()}</h1>
          <p className="products-header-subtitle">
            Curated apparel engineered with high-grade organic fibers, modern cuts, and timeless craftsmanship.
          </p>
        </div>
      </div>

      <div className="container">
        {/* Category Pills Bar */}
        <div className="category-pills-bar">
          {[
            { id: 'all', label: 'All Collections' },
            { id: 'men', label: "Men's Apparel" },
            { id: 'women', label: "Women's Apparel" },
            { id: 'kids', label: "Kids' Apparel" },
            { id: 'accessories', label: 'Accessories' }
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`category-pill ${filters.category === cat.id ? 'active' : ''}`}
              onClick={() => handleCategorySwitch(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Main Content Layout */}
        <div className="products-layout">
          {/* Filters Sidebar */}
          <ProductFilters />

          {/* Products Grid & Toolbar */}
          <div className="products-main-content">
            <div className="products-toolbar">
              <span className="products-count">
                Showing <b>{filteredProducts.length}</b> apparel items
              </span>

              <div className="sort-select-wrapper">
                <ArrowUpDown size={15} color="var(--color-text-muted)" />
                <label htmlFor="sort-select">Sort by:</label>
                <select
                  id="sort-select"
                  className="sort-select"
                  value={filters.sortBy}
                  onChange={(e) => dispatch(setSortBy(e.target.value))}
                >
                  <option value="featured">Featured & Trending</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest Arrivals</option>
                </select>
              </div>
            </div>

            {/* Grid */}
            {filteredProducts.length > 0 ? (
              <div className="products-grid">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="products-empty-state">
                <SearchX className="empty-state-icon" />
                <h3 className="heading-serif" style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>
                  No apparel found matching your filters
                </h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', marginBottom: '1.5rem' }}>
                  Try relaxing your price range, choosing different sizes, or resetting all filters.
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => dispatch(resetFilters())}
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
