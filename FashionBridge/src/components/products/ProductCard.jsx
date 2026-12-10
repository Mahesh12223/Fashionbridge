import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../redux/slices/cartSlice";
import { toggleWishlist } from "../../redux/slices/wishlistSlice";
import { openQuickView, addToast } from "../../redux/slices/uiSlice";
import { StarRating } from "../common/StarRating";
import { Heart, Eye, ShoppingBag, Check } from "lucide-react";

export const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const [isAdded, setIsAdded] = useState(false);

  const isWishlisted = wishlistItems.some((item) => item.id === product.id);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const defaultSize = product.sizes?.[0] || "Standard";
    const defaultColor = product.colors?.[0] || "Default";

    dispatch(
      addToCart({
        product,
        size: defaultSize,
        color: defaultColor,
        quantity: 1,
      }),
    );

    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1800);

    dispatch(
      addToast({
        message: `Added ${product.title} (${defaultSize}) to bag!`,
        type: "success",
      }),
    );
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();

    dispatch(toggleWishlist(product));
    dispatch(
      addToast({
        message: isWishlisted
          ? `Removed from wishlist`
          : `Added ${product.title} to wishlist!`,
        type: isWishlisted ? "info" : "success",
      }),
    );
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(openQuickView(product));
  };

  return (
    <div className="product-card">
      <div className="product-card-image-wrap">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.images?.[0]}
            alt={product.title}
            className="product-card-img"
            loading="lazy"
          />
        </Link>

        {/* Badges */}
        <div className="product-card-badges">
          {product.discount > 0 && (
            <span className="badge badge-sale">-{product.discount}%</span>
          )}
          {product.isTrending && (
            <span className="badge badge-trending">Trending</span>
          )}
        </div>

        {/* Top Right Action Icons */}
        <div className="product-card-actions-top">
          <button
            type="button"
            className={`card-action-btn ${isWishlisted ? "wishlist-active" : ""}`}
            onClick={handleToggleWishlist}
            aria-label="Toggle Wishlist"
            title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart size={18} fill={isWishlisted ? "#ef4444" : "none"} />
          </button>
        </div>

        {/* Quick View Button on Hover */}
        <button
          type="button"
          className="quick-view-overlay-btn"
          onClick={handleQuickView}
        >
          <Eye size={16} /> Quick View
        </button>
      </div>

      <div className="product-card-body">
        <span className="product-card-category">
          {product.category} • {product.subCategory}
        </span>

        <Link
          to={`/product/${product.id}`}
          className="product-card-title"
          title={product.title}
        >
          {product.title}
        </Link>

        <div className="product-card-rating">
          <StarRating rating={product.rating} size={14} />
          <span>({product.reviewCount || 0})</span>
        </div>

        <div className="product-card-footer">
          <div className="product-card-price-box">
            <span className="product-card-price">${product.price}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="product-card-original-price">
                ₹{product.originalPrice}
              </span>
            )}
          </div>

          <button
            type="button"
            className="product-card-add-btn"
            onClick={handleQuickAdd}
            title="Quick add to bag"
          >
            {isAdded ? (
              <>
                <Check size={14} color="#10b981" /> Added
              </>
            ) : (
              <>
                <ShoppingBag size={14} /> Add
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
