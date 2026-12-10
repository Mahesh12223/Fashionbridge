import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  updateQuantity,
  removeFromCart,
  applyPromoCode,
  removePromoCode,
  clearCart,
} from "../redux/slices/cartSlice";
import { addToast } from "../redux/slices/uiSlice";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Sparkles,
  Tag,
  Check,
  X,
  Truck,
} from "lucide-react";
import "../styles/cart.css";

export const CartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    items,
    subtotal,
    discount,
    shipping,
    tax,
    total,
    appliedPromo,
    promoError,
  } = useSelector((state) => state.cart);

  const [promoInput, setPromoInput] = useState("");

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (!promoInput.trim()) return;

    dispatch(applyPromoCode(promoInput));
    if (
      ["FASHION20", "WELCOME10", "FREESHIP"].includes(
        promoInput.trim().toUpperCase(),
      )
    ) {
      dispatch(
        addToast({
          message: `Promo code ${promoInput.toUpperCase()} applied!`,
          type: "success",
        }),
      );
    }
  };

  const handleRemovePromo = () => {
    dispatch(removePromoCode());
    dispatch(addToast({ message: "Promo code removed.", type: "info" }));
  };

  const handleQuantityChange = (cartItemId, newQty) => {
    dispatch(updateQuantity({ cartItemId, quantity: newQty }));
  };

  const handleRemoveItem = (cartItemId, title) => {
    dispatch(removeFromCart(cartItemId));
    dispatch(
      addToast({ message: `Removed ${title} from your bag.`, type: "info" }),
    );
  };

  const remainingForFreeShipping = Math.max(0, 100 - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / 100) * 100);

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="cart-empty-view">
            <ShoppingBag className="cart-empty-icon" />
            <h2
              className="heading-serif"
              style={{ fontSize: "2rem", marginBottom: "0.5rem" }}
            >
              Your Shopping Bag Is Empty
            </h2>
            <p
              style={{
                color: "var(--color-text-muted)",
                fontSize: "0.95rem",
                marginBottom: "2rem",
              }}
            >
              Explore our new seasonal arrivals and discover tailored
              essentials.
            </p>
            <Link
              to="/products?category=all"
              className="btn btn-primary btn-lg"
            >
              Explore Collections <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="cart-page-title">Shopping Bag ({items.length})</h1>

        <div className="cart-layout">
          {/* Items Section */}
          <div className="cart-main-content">
            {/* Free Shipping Tracker */}
            <div className="free-shipping-tracker">
              <div className="shipping-tracker-text">
                <Truck size={18} color="var(--color-primary)" />
                {remainingForFreeShipping > 0 ? (
                  <span>
                    Add <b>${remainingForFreeShipping.toFixed(2)}</b> more to
                    qualify for <b>FREE Express Delivery</b>!
                  </span>
                ) : (
                  <span
                    style={{ color: "var(--color-success)", fontWeight: 600 }}
                  >
                    ✨ Congratulations! Your order qualifies for FREE Express
                    Delivery!
                  </span>
                )}
              </div>
              <div className="shipping-progress-bar">
                <div
                  className="shipping-progress-fill"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>

            {/* Items List */}
            <div className="cart-items-list">
              {items.map((item) => (
                <div key={item.cartItemId} className="cart-item-card">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="cart-item-img"
                  />

                  <div className="cart-item-info">
                    <span className="cart-item-category">{item.category}</span>
                    <Link
                      to={`/product/${item.id}`}
                      className="cart-item-title"
                      style={{ color: "inherit" }}
                    >
                      {item.title}
                    </Link>

                    <div className="cart-item-variants">
                      <span>
                        Size: <b>{item.selectedSize}</b>
                      </span>
                      <span>
                        Color: <b>{item.selectedColor}</b>
                      </span>
                    </div>

                    <div className="cart-item-price">₹{item.price} each</div>
                  </div>

                  <div className="cart-item-actions">
                    <div
                      className="quantity-stepper"
                      style={{ height: "38px" }}
                    >
                      <button
                        type="button"
                        className="stepper-btn"
                        style={{ width: "34px", height: "38px" }}
                        onClick={() =>
                          handleQuantityChange(
                            item.cartItemId,
                            item.quantity - 1,
                          )
                        }
                      >
                        <Minus size={12} />
                      </button>
                      <span
                        className="stepper-value"
                        style={{ width: "34px", fontSize: "0.85rem" }}
                      >
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="stepper-btn"
                        style={{ width: "34px", height: "38px" }}
                        onClick={() =>
                          handleQuantityChange(
                            item.cartItemId,
                            item.quantity + 1,
                          )
                        }
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <span
                      style={{
                        fontWeight: 700,
                        fontSize: "1.05rem",
                        color: "var(--color-primary)",
                      }}
                    >
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </span>

                    <button
                      type="button"
                      className="cart-item-remove-btn"
                      onClick={() =>
                        handleRemoveItem(item.cartItemId, item.title)
                      }
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "1.5rem",
              }}
            >
              <Link
                to="/products?category=all"
                className="continue-shopping-link"
                style={{ margin: 0 }}
              >
                ← Continue Shopping
              </Link>
              <button
                type="button"
                onClick={() => {
                  dispatch(clearCart());
                  dispatch(
                    addToast({ message: "Cart cleared.", type: "info" }),
                  );
                }}
                className="btn btn-ghost btn-sm"
                style={{
                  color: "var(--color-text-muted)",
                  fontSize: "0.82rem",
                }}
              >
                Clear Entire Bag
              </button>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="order-summary-card">
            <h3 className="order-summary-title">Order Summary</h3>

            {/* Promo Code Input */}
            <div className="promo-code-box">
              {appliedPromo ? (
                <div className="applied-promo-badge">
                  <span>
                    🏷️ <b>{appliedPromo.code}</b> ({appliedPromo.description})
                  </span>
                  <button
                    type="button"
                    onClick={handleRemovePromo}
                    style={{ color: "inherit", padding: "2px" }}
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyPromo}>
                  <div className="promo-input-group">
                    <input
                      type="text"
                      placeholder="Promo Code (e.g. FASHION20)"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      className="promo-input"
                    />
                    <button type="submit" className="btn btn-outline btn-sm">
                      Apply
                    </button>
                  </div>
                  {promoError && (
                    <span
                      style={{
                        color: "var(--color-error)",
                        fontSize: "0.78rem",
                        marginTop: "0.35rem",
                        display: "block",
                      }}
                    >
                      {promoError}
                    </span>
                  )}
                </form>
              )}
            </div>

            {/* Price Calculations */}
            <div className="summary-rows">
              <div className="summary-row">
                <span>
                  Subtotal ({items.reduce((acc, i) => acc + i.quantity, 0)}{" "}
                  items)
                </span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>

              {discount > 0 && (
                <div className="summary-row discount-row">
                  <span>Promotional Discount</span>
                  <span>-₹{discount.toFixed(2)}</span>
                </div>
              )}

              <div className="summary-row">
                <span>Estimated Shipping</span>
                <span>
                  {shipping === 0 ? (
                    <b style={{ color: "var(--color-success)" }}>FREE</b>
                  ) : (
                    `$${shipping.toFixed(2)}`
                  )}
                </span>
              </div>

              <div className="summary-row">
                <span>Estimated Sales Tax (5%)</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>

              <div className="summary-row total-row">
                <span>Estimated Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              className="checkout-cta-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout <ArrowRight size={18} />
            </button>

            <div style={{ textAlign: "center", marginTop: "1.25rem" }}>
              <span
                style={{
                  fontSize: "0.78rem",
                  color: "var(--color-text-muted)",
                }}
              >
                🔒 256-Bit SSL Encrypted & Guaranteed Checkout
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
