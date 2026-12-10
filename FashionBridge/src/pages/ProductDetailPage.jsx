import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";
import { toggleWishlist } from "../redux/slices/wishlistSlice";
import { openSizeGuide, addToast } from "../redux/slices/uiSlice";
import { api } from "../services/api";
import { StarRating } from "../components/common/StarRating";
import ProductCard from "../components/products/ProductCard";
import {
  Heart,
  ShoppingBag,
  Ruler,
  Truck,
  RotateCcw,
  ShieldCheck,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Plus,
  Minus,
  Sparkles,
} from "lucide-react";
import "../styles/product-detail.css";

export const ProductDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const products = useSelector((state) => state.products.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const user = useSelector((state) => state.auth.user);

  const [product, setProduct] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  // Accordion toggle states
  const [openAccordions, setOpenAccordions] = useState({
    details: true,
    material: false,
    shipping: false,
  });

  // Reviews state
  const [reviews, setReviews] = useState([]);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState("");
  const [authorName, setAuthorName] = useState("");

  // Fetch product and reviews
  useEffect(() => {
    const fetchCurrent = async () => {
      const found = products.find((p) => p.id === id);
      if (found) {
        setProduct(found);
        setSelectedSize(found.sizes?.[0] || "Standard");
        setSelectedColor(found.colors?.[0] || "Default");
      } else {
        try {
          const fetched = await api.getProductById(id);
          setProduct(fetched);
          setSelectedSize(fetched.sizes?.[0] || "Standard");
          setSelectedColor(fetched.colors?.[0] || "Default");
        } catch (e) {
          console.error(e);
        }
      }

      // Fetch reviews
      try {
        const revs = await api.getReviews(id);
        setReviews(revs);
      } catch (e) {
        console.error(e);
      }
    };

    fetchCurrent();
    setActiveImageIndex(0);
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id, products]);

  if (!product) {
    return (
      <div
        className="container"
        style={{ padding: "6rem 0", textAlign: "center" }}
      >
        <h2 className="heading-serif">Loading apparel details...</h2>
      </div>
    );
  }

  const isWishlisted = wishlistItems.some((item) => item.id === product.id);
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        product,
        size: selectedSize,
        color: selectedColor,
        quantity,
      }),
    );
    dispatch(
      addToast({
        message: `Added ${product.title} (${selectedSize}, ${selectedColor}) to your bag!`,
        type: "success",
      }),
    );
  };

  const handleToggleWishlist = () => {
    dispatch(toggleWishlist(product));
    dispatch(
      addToast({
        message: isWishlisted
          ? `Removed from wishlist`
          : `Added to your wishlist!`,
        type: isWishlisted ? "info" : "success",
      }),
    );
  };

  const toggleAccordion = (section) => {
    setOpenAccordions((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    const name = authorName.trim() || user?.name || "Verified Customer";
    if (!newComment.trim()) return;

    const newRev = {
      productId: product.id,
      userName: name,
      rating: newRating,
      comment: newComment.trim(),
    };

    const saved = await api.createReview(newRev);
    setReviews([saved, ...reviews]);
    setNewComment("");
    setAuthorName("");
    dispatch(
      addToast({
        message: "Thank you! Your review was published.",
        type: "success",
      }),
    );
  };

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Breadcrumb Navigation */}
        <div className="breadcrumbs-bar">
          <Link to="/">Home</Link>
          <span className="breadcrumbs-separator">/</span>
          <Link to={`/products?category=${product.category}`}>
            {product.category.toUpperCase()}
          </Link>
          <span className="breadcrumbs-separator">/</span>
          <span style={{ color: "var(--color-text-main)", fontWeight: 500 }}>
            {product.title}
          </span>
        </div>

        {/* Main Product Layout */}
        <div className="product-detail-layout">
          {/* Gallery */}
          <div className="product-gallery-container">
            {product.images && product.images.length > 1 && (
              <div className="gallery-thumbnails">
                {product.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`thumbnail-btn ${activeImageIndex === idx ? "active" : ""}`}
                    onClick={() => setActiveImageIndex(idx)}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.title} view ${idx + 1}`}
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="gallery-main-image-wrap">
              <img
                src={product.images?.[activeImageIndex] || product.images?.[0]}
                alt={product.title}
                className="gallery-main-img"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="product-detail-info">
            <span className="product-detail-category">
              {product.category} • {product.subCategory}
            </span>

            <h1 className="product-detail-title">{product.title}</h1>

            <div className="product-detail-meta">
              <div className="product-detail-rating">
                <StarRating rating={product.rating} size={18} />
                <span>{product.rating}</span>
              </div>
              <a href="#reviews" className="product-reviews-link">
                Read {reviews.length + (product.reviewCount || 0)} Customer
                Reviews
              </a>
              {product.inStock ? (
                <span className="badge badge-stock-in">In Stock</span>
              ) : (
                <span className="badge badge-stock-low">Limited Units</span>
              )}
            </div>

            <div className="product-detail-price-box">
              <span className="product-current-price">${product.price}</span>
              {product.originalPrice &&
                product.originalPrice > product.price && (
                  <>
                    <span className="product-original-price">
                      ₹{product.originalPrice}
                    </span>
                    <span className="badge badge-sale">
                      Save ₹{product.originalPrice - product.price}
                    </span>
                  </>
                )}
            </div>

            <p className="product-short-desc">{product.description}</p>

            {/* Colors Selector */}
            {product.colors && product.colors.length > 0 && (
              <div className="option-selector-group">
                <div className="option-selector-header">
                  <span>
                    Color: <b>{selectedColor}</b>
                  </span>
                </div>
                <div className="detail-color-options">
                  {product.colors.map((clr) => (
                    <button
                      key={clr}
                      type="button"
                      className={`detail-color-chip ${selectedColor === clr ? "active" : ""}`}
                      onClick={() => setSelectedColor(clr)}
                    >
                      {clr}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes Selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="option-selector-group">
                <div className="option-selector-header">
                  <span>
                    Size: <b>{selectedSize}</b>
                  </span>
                  <button
                    type="button"
                    className="size-guide-link-btn"
                    onClick={() => dispatch(openSizeGuide(product.category))}
                  >
                    <Ruler size={14} /> Size & Fit Guide
                  </button>
                </div>
                <div className="detail-size-options">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      className={`detail-size-btn ${selectedSize === sz ? "active" : ""}`}
                      onClick={() => setSelectedSize(sz)}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Stepper & Add to Bag */}
            <div className="detail-actions-row">
              <div className="quantity-stepper">
                <button
                  type="button"
                  className="stepper-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span className="stepper-value">{quantity}</span>
                <button
                  type="button"
                  className="stepper-btn"
                  onClick={() => setQuantity(quantity + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                type="button"
                className="detail-add-to-cart-btn"
                onClick={handleAddToCart}
              >
                <ShoppingBag size={20} />
                Add to Bag • ${(product.price * quantity).toFixed(2)}
              </button>

              <button
                type="button"
                className={`detail-wishlist-btn ${isWishlisted ? "active" : ""}`}
                onClick={handleToggleWishlist}
                title="Save to Wishlist"
              >
                <Heart size={20} fill={isWishlisted ? "#ef4444" : "none"} />
              </button>
            </div>

            {/* Accordions */}
            <div className="product-accordions">
              {/* Description & Details */}
              <div className="accordion-item">
                <button
                  type="button"
                  className="accordion-header"
                  onClick={() => toggleAccordion("details")}
                >
                  <span>Product Specifications & Fit</span>
                  {openAccordions.details ? (
                    <ChevronUp size={18} />
                  ) : (
                    <ChevronDown size={18} />
                  )}
                </button>
                {openAccordions.details && (
                  <div className="accordion-body">
                    <p>{product.description}</p>
                    <ul
                      style={{
                        listStyle: "disc",
                        paddingLeft: "1.25rem",
                        marginTop: "0.5rem",
                      }}
                    >
                      <li>
                        Standard tailored fit designed for effortless silhouette
                      </li>
                      <li>Reinforced seam construction for long-term wear</li>
                      <li>Department: {product.category.toUpperCase()}</li>
                    </ul>
                  </div>
                )}
              </div>

              {/* Material & Care */}
              <div className="accordion-item">
                <button
                  type="button"
                  className="accordion-header"
                  onClick={() => toggleAccordion("material")}
                >
                  <span>Materials & Fabric Care</span>
                  {openAccordions.material ? (
                    <ChevronUp size={18} />
                  ) : (
                    <ChevronDown size={18} />
                  )}
                </button>
                {openAccordions.material && (
                  <div className="accordion-body">
                    <p>
                      <b>Composition:</b>{" "}
                      {product.material || "Premium organic woven fibers."}
                    </p>
                    <p style={{ marginTop: "0.4rem" }}>
                      <b>Care:</b>{" "}
                      {product.careInstructions ||
                        "Machine wash cold. Gentle tumble dry."}
                    </p>
                  </div>
                )}
              </div>

              {/* Shipping & Delivery */}
              <div className="accordion-item">
                <button
                  type="button"
                  className="accordion-header"
                  onClick={() => toggleAccordion("shipping")}
                >
                  <span>Shipping, Delivery & Returns</span>
                  {openAccordions.shipping ? (
                    <ChevronUp size={18} />
                  ) : (
                    <ChevronDown size={18} />
                  )}
                </button>
                {openAccordions.shipping && (
                  <div className="accordion-body">
                    <p>
                      • Complimentary standard shipping on orders over $100.
                    </p>
                    <p>• Fast dispatch within 24 hours.</p>
                    <p>
                      • 30-day complimentary returns on unworn items with tags
                      attached.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews Section */}
        <section id="reviews" className="product-reviews-section">
          <div
            className="section-title-wrapper"
            style={{ textAlign: "left", marginBottom: "2rem" }}
          >
            <span className="section-subtitle">Verified Feedback</span>
            <h2 className="section-title" style={{ textAlign: "left" }}>
              Customer Reviews
            </h2>
          </div>

          <div className="reviews-header-grid">
            {/* Write a review */}
            <div
              style={{
                backgroundColor: "#ffffff",
                padding: "1.75rem",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--color-border)",
              }}
            >
              <h3
                style={{
                  fontSize: "1.2rem",
                  fontWeight: 600,
                  marginBottom: "1rem",
                }}
              >
                Share Your Experience
              </h3>
              <form onSubmit={handleReviewSubmit}>
                <div className="form-group">
                  <label className="form-label">Your Name</label>
                  <input
                    type="text"
                    placeholder={user ? user.name : "e.g. Eleanor Vance"}
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Rating</label>
                  <div style={{ padding: "0.4rem 0" }}>
                    <StarRating
                      rating={newRating}
                      size={22}
                      interactive={true}
                      onRatingChange={(r) => setNewRating(r)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Review Comment</label>
                  <textarea
                    rows={4}
                    placeholder="Describe the fabric quality, sizing accuracy, and overall fit..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="form-textarea"
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-full">
                  Post Review
                </button>
              </form>
            </div>

            {/* Existing Reviews List */}
            <div>
              {reviews.length > 0 ? (
                reviews.map((rev) => (
                  <div key={rev.id} className="review-card">
                    <div className="review-card-header">
                      <span className="review-author">{rev.userName}</span>
                      <span className="review-date">{rev.date}</span>
                    </div>
                    <div style={{ marginBottom: "0.5rem" }}>
                      <StarRating rating={rev.rating} size={14} />
                    </div>
                    <p
                      style={{
                        fontSize: "0.88rem",
                        color: "var(--color-text-muted)",
                        lineHeight: 1.5,
                      }}
                    >
                      "{rev.comment}"
                    </p>
                  </div>
                ))
              ) : (
                <div
                  style={{
                    padding: "2rem",
                    textAlign: "center",
                    color: "var(--color-text-muted)",
                    backgroundColor: "#ffffff",
                    borderRadius: "var(--radius-sm)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <p>
                    No reviews submitted yet. Be the first to review this style!
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Related Products Grid */}
        {relatedProducts.length > 0 && (
          <section
            style={{
              paddingTop: "3.5rem",
              borderTop: "1px solid var(--color-border)",
            }}
          >
            <div
              className="section-title-wrapper"
              style={{ textAlign: "left", marginBottom: "2rem" }}
            >
              <span className="section-subtitle">Complete The Look</span>
              <h2 className="section-title" style={{ textAlign: "left" }}>
                You May Also Adore
              </h2>
            </div>
            <div
              className="products-grid"
              style={{
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              }}
            >
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
