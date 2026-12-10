import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromWishlist, clearWishlist } from '../redux/slices/wishlistSlice';
import { addToCart } from '../redux/slices/cartSlice';
import { addToast } from '../redux/slices/uiSlice';
import { Heart, ShoppingBag, Trash2, ArrowRight, X } from 'lucide-react';
import '../styles/wishlist.css';

export const WishlistPage = () => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const handleMoveToCart = (product) => {
    const defaultSize = product.sizes?.[0] || 'Standard';
    const defaultColor = product.colors?.[0] || 'Default';

    dispatch(
      addToCart({
        product,
        size: defaultSize,
        color: defaultColor,
        quantity: 1
      })
    );
    dispatch(removeFromWishlist(product.id));
    dispatch(
      addToast({
        message: `Moved ${product.title} to your bag!`,
        type: 'success'
      })
    );
  };

  const handleRemove = (productId, title) => {
    dispatch(removeFromWishlist(productId));
    dispatch(addToast({ message: `Removed ${title} from wishlist.`, type: 'info' }));
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-page">
        <div className="container">
          <div className="cart-empty-view">
            <Heart className="cart-empty-icon" />
            <h2 className="heading-serif" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
              Your Wishlist Is Empty
            </h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', marginBottom: '2rem' }}>
              Save items you love by tapping the heart icon on any product card.
            </p>
            <Link to="/products?category=all" className="btn btn-primary btn-lg">
              Discover Apparel <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="container">
        <div className="wishlist-header">
          <h1 className="wishlist-title">My Wishlist ({wishlistItems.length})</h1>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              dispatch(clearWishlist());
              dispatch(addToast({ message: 'Wishlist cleared.', type: 'info' }));
            }}
            style={{ color: 'var(--color-text-muted)' }}
          >
            Clear Wishlist
          </button>
        </div>

        <div className="wishlist-grid">
          {wishlistItems.map((item) => (
            <div key={item.id} className="wishlist-card">
              <div className="wishlist-img-wrap">
                <Link to={`/product/${item.id}`}>
                  <img
                    src={item.images?.[0]}
                    alt={item.title}
                    className="wishlist-img"
                  />
                </Link>
                <button
                  type="button"
                  className="wishlist-remove-icon-btn"
                  onClick={() => handleRemove(item.id, item.title)}
                  title="Remove item"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="wishlist-card-body">
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>
                  {item.category}
                </span>
                <Link to={`/product/${item.id}`} className="wishlist-card-title">
                  {item.title}
                </Link>
                <div className="wishlist-card-price">${item.price}</div>

                <button
                  type="button"
                  className="wishlist-move-to-cart-btn"
                  onClick={() => handleMoveToCart(item)}
                >
                  <ShoppingBag size={16} /> Move to Bag
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;
