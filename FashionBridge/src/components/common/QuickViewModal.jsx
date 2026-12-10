import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { closeQuickView, addToast } from '../../redux/slices/uiSlice';
import { addToCart } from '../../redux/slices/cartSlice';
import { toggleWishlist } from '../../redux/slices/wishlistSlice';
import { StarRating } from './StarRating';
import { X, Heart, ShoppingBag, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

export const QuickViewModal = () => {
  const dispatch = useDispatch();
  const product = useSelector((state) => state.ui.quickViewProduct);
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const currentSize = selectedSize || product.sizes?.[0] || 'Standard';
  const currentColor = selectedColor || product.colors?.[0] || 'Default';
  const isWishlisted = wishlistItems.some((item) => item.id === product.id);

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        product,
        size: currentSize,
        color: currentColor,
        quantity
      })
    );
    dispatch(
      addToast({
        message: `Added ${product.title} (${currentSize}) to your bag!`,
        type: 'success'
      })
    );
    dispatch(closeQuickView());
  };

  const handleToggleWishlist = () => {
    dispatch(toggleWishlist(product));
    dispatch(
      addToast({
        message: isWishlisted ? `Removed from wishlist` : `Added to your wishlist!`,
        type: isWishlisted ? 'info' : 'success'
      })
    );
  };

  return (
    <div className="modal-backdrop" onClick={() => dispatch(closeQuickView())}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '850px', padding: 0 }}
      >
        <button className="modal-close-btn" onClick={() => dispatch(closeQuickView())}>
          <X size={18} />
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '440px' }}>
          <div style={{ backgroundColor: 'var(--color-surface)', height: '100%' }}>
            <img
              src={product.images?.[0]}
              alt={product.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
            <span
              style={{
                fontSize: '0.78rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--color-accent-dark)',
                fontWeight: 600,
                marginBottom: '0.35rem'
              }}
            >
              {product.category} • {product.subCategory}
            </span>

            <h3
              className="heading-serif"
              style={{ fontSize: '1.45rem', color: 'var(--color-primary)', marginBottom: '0.75rem' }}
            >
              {product.title}
            </h3>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <StarRating rating={product.rating} />
              <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                ({product.reviewCount || 0} reviews)
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.65rem', marginBottom: '1rem' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                ${product.price}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span style={{ fontSize: '1rem', color: 'var(--color-text-light)', textDecoration: 'line-through' }}>
                  ${product.originalPrice}
                </span>
              )}
            </div>

            <p
              style={{
                fontSize: '0.88rem',
                color: 'var(--color-text-muted)',
                marginBottom: '1.25rem',
                lineHeight: 1.5
              }}
            >
              {product.description}
            </p>

            {/* Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div style={{ marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>
                  Select Size: <b>{currentSize}</b>
                </span>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`detail-size-btn ${currentSize === sz ? 'active' : ''}`}
                      style={{ height: '36px', minWidth: '40px', fontSize: '0.82rem' }}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div style={{ marginTop: 'auto', display: 'flex', gap: '0.75rem', paddingTop: '1rem' }}>
              <button
                className="btn btn-primary"
                onClick={handleAddToCart}
                style={{ flex: 1, padding: '0.75rem' }}
              >
                <ShoppingBag size={18} />
                Add to Bag
              </button>

              <button
                className={`detail-wishlist-btn ${isWishlisted ? 'active' : ''}`}
                onClick={handleToggleWishlist}
                title="Save to Wishlist"
              >
                <Heart size={18} fill={isWishlisted ? '#ef4444' : 'none'} />
              </button>
            </div>

            <Link
              to={`/product/${product.id}`}
              onClick={() => dispatch(closeQuickView())}
              style={{
                marginTop: '0.75rem',
                textAlign: 'center',
                fontSize: '0.82rem',
                color: 'var(--color-accent-dark)',
                fontWeight: 600,
                textDecoration: 'underline'
              }}
            >
              View Full Product Specifications & Reviews →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
