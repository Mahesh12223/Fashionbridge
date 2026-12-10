import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { placeOrder } from "../redux/slices/orderSlice";
import { clearCart } from "../redux/slices/cartSlice";
import { addToast } from "../redux/slices/uiSlice";
import { validateField } from "../services/validation";
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  Truck,
  CreditCard,
  Building2,
  DollarSign,
  ArrowRight,
} from "lucide-react";
import "../styles/checkout.css";

export const CheckoutPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);
  const { items, subtotal, discount, shipping, tax, total } = useSelector(
    (state) => state.cart,
  );

  const [activeStep, setActiveStep] = useState(1);

  // Form State
  const [formData, setFormData] = useState({
    fullName: user ? user.name : "",
    email: user ? user.email : "",
    phone: user?.phone || "",
    street: user?.address?.street || "",
    city: user?.address?.city || "",
    state: user?.address?.state || "",
    zipCode: user?.address?.zipCode || "",
    deliveryMethod: "standard",
    paymentMethod: "credit_card",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
    cardName: user ? user.name : "",
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const validateStep1 = () => {
    const errs = {};
    const nameErr = validateField("fullName", formData.fullName);
    const emailErr = validateField("email", formData.email);
    const phoneErr = validateField("phone", formData.phone);
    const streetErr = validateField("street", formData.street);
    const cityErr = validateField("city", formData.city);
    const zipErr = validateField("zipCode", formData.zipCode);

    if (nameErr) errs.fullName = nameErr;
    if (emailErr) errs.email = emailErr;
    if (phoneErr) errs.phone = phoneErr;
    if (streetErr) errs.street = streetErr;
    if (cityErr) errs.city = cityErr;
    if (zipErr) errs.zipCode = zipErr;

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep3 = () => {
    if (formData.paymentMethod === "credit_card") {
      const errs = {};
      const cardErr = validateField("cardNumber", formData.cardNumber);
      const expErr = validateField("cardExpiry", formData.cardExpiry);
      const cvvErr = validateField("cardCvv", formData.cardCvv);

      if (cardErr) errs.cardNumber = cardErr;
      if (expErr) errs.cardExpiry = expErr;
      if (cvvErr) errs.cardCvv = cvvErr;

      setErrors(errs);
      return Object.keys(errs).length === 0;
    }
    return true;
  };

  const handleProceedToStep2 = (e) => {
    e.preventDefault();
    if (validateStep1()) {
      setActiveStep(2);
    } else {
      dispatch(
        addToast({
          message: "Please fix the highlighted form errors.",
          type: "error",
        }),
      );
    }
  };

  const handleProceedToStep3 = (e) => {
    e.preventDefault();
    setActiveStep(3);
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!validateStep3()) {
      dispatch(
        addToast({
          message: "Please correct payment information.",
          type: "error",
        }),
      );
      return;
    }

    const orderPayload = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      userId: user ? user.id : "guest",
      customerName: formData.fullName,
      email: formData.email,
      shippingAddress: {
        fullName: formData.fullName,
        street: formData.street,
        city: formData.city,
        state: formData.state,
        zipCode: formData.zipCode,
        phone: formData.phone,
      },
      items: items.map((i) => ({
        id: i.id,
        title: i.title,
        price: i.price,
        size: i.selectedSize,
        color: i.selectedColor,
        quantity: i.quantity,
        image: i.image,
      })),
      subtotal,
      discount,
      shipping,
      tax,
      total,
      paymentMethod: formData.paymentMethod,
      orderDate: new Date().toISOString(),
    };

    await dispatch(placeOrder(orderPayload)).unwrap();
    dispatch(clearCart());
    dispatch(
      addToast({ message: "Order placed successfully!", type: "success" }),
    );
    navigate("/order-success");
  };

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  return (
    <div className="checkout-page">
      <div className="container">
        {/* Stepper indicator */}
        <div className="checkout-steps-bar">
          <div
            className={`checkout-step-item ${activeStep === 1 ? "active" : ""} ${activeStep > 1 ? "completed" : ""}`}
          >
            <div className="step-number-bubble">
              {activeStep > 1 ? <CheckCircle2 size={16} /> : "1"}
            </div>
            <span>Shipping Details</span>
          </div>

          <div
            style={{
              flex: 1,
              height: "2px",
              background: "var(--color-border)",
              margin: "0 1rem",
            }}
          />

          <div
            className={`checkout-step-item ${activeStep === 2 ? "active" : ""} ${activeStep > 2 ? "completed" : ""}`}
          >
            <div className="step-number-bubble">
              {activeStep > 2 ? <CheckCircle2 size={16} /> : "2"}
            </div>
            <span>Delivery Method</span>
          </div>

          <div
            style={{
              flex: 1,
              height: "2px",
              background: "var(--color-border)",
              margin: "0 1rem",
            }}
          />

          <div
            className={`checkout-step-item ${activeStep === 3 ? "active" : ""}`}
          >
            <div className="step-number-bubble">3</div>
            <span>Payment & Confirmation</span>
          </div>
        </div>

        <div className="checkout-layout">
          {/* Main Form Content */}
          <div className="checkout-main-content">
            {/* STEP 1: Shipping Details */}
            {activeStep === 1 && (
              <form
                onSubmit={handleProceedToStep2}
                className="checkout-form-card"
              >
                <div className="checkout-section-header">
                  <h2 className="checkout-section-title">
                    <Truck size={20} /> 1. Shipping Address
                  </h2>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Eleanor Vance"
                      value={formData.fullName}
                      onChange={(e) =>
                        handleInputChange("fullName", e.target.value)
                      }
                      className={`form-input ${errors.fullName ? "is-invalid" : formData.fullName ? "is-valid" : ""}`}
                    />
                    {errors.fullName && (
                      <span className="form-error-msg">{errors.fullName}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input
                      type="email"
                      placeholder="e.g. eleanor@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      className={`form-input ${errors.email ? "is-invalid" : formData.email ? "is-valid" : ""}`}
                    />
                    {errors.email && (
                      <span className="form-error-msg">{errors.email}</span>
                    )}
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input
                      type="tel"
                      placeholder="e.g. 9876543210"
                      value={formData.phone}
                      onChange={(e) =>
                        handleInputChange("phone", e.target.value)
                      }
                      className={`form-input ${errors.phone ? "is-invalid" : formData.phone ? "is-valid" : ""}`}
                    />
                    {errors.phone && (
                      <span className="form-error-msg">{errors.phone}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Street Address *</label>
                    <input
                      type="text"
                      placeholder="e.g. 450 Madison Avenue, Apt 4B"
                      value={formData.street}
                      onChange={(e) =>
                        handleInputChange("street", e.target.value)
                      }
                      className={`form-input ${errors.street ? "is-invalid" : formData.street ? "is-valid" : ""}`}
                    />
                    {errors.street && (
                      <span className="form-error-msg">{errors.street}</span>
                    )}
                  </div>
                </div>

                <div className="form-row-3">
                  <div className="form-group">
                    <label className="form-label">City *</label>
                    <input
                      type="text"
                      placeholder="New York"
                      value={formData.city}
                      onChange={(e) =>
                        handleInputChange("city", e.target.value)
                      }
                      className={`form-input ${errors.city ? "is-invalid" : formData.city ? "is-valid" : ""}`}
                    />
                    {errors.city && (
                      <span className="form-error-msg">{errors.city}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">State</label>
                    <input
                      type="text"
                      placeholder="NY"
                      value={formData.state}
                      onChange={(e) =>
                        handleInputChange("state", e.target.value)
                      }
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Zip Code *</label>
                    <input
                      type="text"
                      placeholder="10022"
                      value={formData.zipCode}
                      onChange={(e) =>
                        handleInputChange("zipCode", e.target.value)
                      }
                      className={`form-input ${errors.zipCode ? "is-invalid" : formData.zipCode ? "is-valid" : ""}`}
                    />
                    {errors.zipCode && (
                      <span className="form-error-msg">{errors.zipCode}</span>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-full"
                  style={{ marginTop: "1rem" }}
                >
                  Continue to Delivery Method <ArrowRight size={16} />
                </button>
              </form>
            )}

            {/* STEP 2: Delivery Options */}
            {activeStep === 2 && (
              <div className="checkout-form-card">
                <div className="checkout-section-header">
                  <h2 className="checkout-section-title">
                    <Truck size={20} /> 2. Delivery Method
                  </h2>
                </div>

                <div className="payment-methods-grid">
                  <label
                    className={`payment-method-card ${formData.deliveryMethod === "standard" ? "selected" : ""}`}
                    onClick={() =>
                      handleInputChange("deliveryMethod", "standard")
                    }
                  >
                    <div className="payment-method-label">
                      <input
                        type="radio"
                        name="deliveryMethod"
                        checked={formData.deliveryMethod === "standard"}
                        onChange={() =>
                          handleInputChange("deliveryMethod", "standard")
                        }
                      />
                      <div>
                        <b>Standard Express (3-5 Business Days)</b>
                        <p
                          style={{
                            fontSize: "0.8rem",
                            color: "var(--color-text-muted)",
                            margin: 0,
                          }}
                        >
                          Complimentary on orders above $100
                        </p>
                      </div>
                    </div>
                    <b>{shipping === 0 ? "FREE" : `₹${shipping.toFixed(2)}`}</b>
                  </label>

                  <label
                    className={`payment-method-card ${formData.deliveryMethod === "priority" ? "selected" : ""}`}
                    onClick={() =>
                      handleInputChange("deliveryMethod", "priority")
                    }
                  >
                    <div className="payment-method-label">
                      <input
                        type="radio"
                        name="deliveryMethod"
                        checked={formData.deliveryMethod === "priority"}
                        onChange={() =>
                          handleInputChange("deliveryMethod", "priority")
                        }
                      />
                      <div>
                        <b>Next Day Concierge Air</b>
                        <p
                          style={{
                            fontSize: "0.8rem",
                            color: "var(--color-text-muted)",
                            margin: 0,
                          }}
                        >
                          Guaranteed morning arrival with signature
                        </p>
                      </div>
                    </div>
                    <b>$25.00</b>
                  </label>
                </div>

                <div style={{ display: "flex", gap: "1rem" }}>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setActiveStep(1)}
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    style={{ flex: 1 }}
                    onClick={handleProceedToStep3}
                  >
                    Continue to Payment <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Payment & Place Order */}
            {activeStep === 3 && (
              <form onSubmit={handlePlaceOrder} className="checkout-form-card">
                <div className="checkout-section-header">
                  <h2 className="checkout-section-title">
                    <Lock size={20} /> 3. Secure Payment
                  </h2>
                </div>

                {/* Method selector */}
                <div className="payment-methods-grid">
                  <label
                    className={`payment-method-card ${formData.paymentMethod === "credit_card" ? "selected" : ""}`}
                    onClick={() =>
                      handleInputChange("paymentMethod", "credit_card")
                    }
                  >
                    <div className="payment-method-label">
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={formData.paymentMethod === "credit_card"}
                        onChange={() =>
                          handleInputChange("paymentMethod", "credit_card")
                        }
                      />
                      <CreditCard size={18} />
                      <span>Credit / Debit Card</span>
                    </div>
                    <span
                      style={{
                        fontSize: "0.8rem",
                        color: "var(--color-text-muted)",
                      }}
                    >
                      Visa, MC, Amex
                    </span>
                  </label>

                  <label
                    className={`payment-method-card ${formData.paymentMethod === "cod" ? "selected" : ""}`}
                    onClick={() => handleInputChange("paymentMethod", "cod")}
                  >
                    <div className="payment-method-label">
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={formData.paymentMethod === "cod"}
                        onChange={() =>
                          handleInputChange("paymentMethod", "cod")
                        }
                      />
                      <DollarSign size={18} />
                      <span>Cash on Delivery</span>
                    </div>
                    <span
                      style={{
                        fontSize: "0.8rem",
                        color: "var(--color-text-muted)",
                      }}
                    >
                      Pay upon receipt
                    </span>
                  </label>
                </div>

                {/* Card input fields if credit card chosen */}
                {formData.paymentMethod === "credit_card" && (
                  <div
                    style={{
                      backgroundColor: "var(--color-surface)",
                      padding: "1.25rem",
                      borderRadius: "var(--radius-sm)",
                      marginBottom: "1.5rem",
                    }}
                  >
                    <div className="form-group">
                      <label className="form-label">
                        Card Number (16 Digits) *
                      </label>
                      <input
                        type="text"
                        maxLength="16"
                        placeholder="4532 8921 4452 9012"
                        value={formData.cardNumber}
                        onChange={(e) =>
                          handleInputChange(
                            "cardNumber",
                            e.target.value.replace(/\D/g, ""),
                          )
                        }
                        className={`form-input ${errors.cardNumber ? "is-invalid" : formData.cardNumber ? "is-valid" : ""}`}
                      />
                      {errors.cardNumber && (
                        <span className="form-error-msg">
                          {errors.cardNumber}
                        </span>
                      )}
                    </div>

                    <div className="form-row-2">
                      <div className="form-group">
                        <label className="form-label">
                          Expiration (MM/YY) *
                        </label>
                        <input
                          type="text"
                          maxLength="5"
                          placeholder="08/28"
                          value={formData.cardExpiry}
                          onChange={(e) =>
                            handleInputChange("cardExpiry", e.target.value)
                          }
                          className={`form-input ${errors.cardExpiry ? "is-invalid" : formData.cardExpiry ? "is-valid" : ""}`}
                        />
                        {errors.cardExpiry && (
                          <span className="form-error-msg">
                            {errors.cardExpiry}
                          </span>
                        )}
                      </div>

                      <div className="form-group">
                        <label className="form-label">
                          CVV Code (3 Digits) *
                        </label>
                        <input
                          type="password"
                          maxLength="4"
                          placeholder="382"
                          value={formData.cardCvv}
                          onChange={(e) =>
                            handleInputChange(
                              "cardCvv",
                              e.target.value.replace(/\D/g, ""),
                            )
                          }
                          className={`form-input ${errors.cardCvv ? "is-invalid" : formData.cardCvv ? "is-valid" : ""}`}
                        />
                        {errors.cardCvv && (
                          <span className="form-error-msg">
                            {errors.cardCvv}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div style={{ display: "flex", gap: "1rem" }}>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setActiveStep(2)}
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ flex: 1, backgroundColor: "var(--color-primary)" }}
                  >
                    Place Order • ₹{total.toFixed(2)}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Checkout Review Sidebar */}
          <div className="checkout-review-card">
            <h3 className="order-summary-title">
              Items in Order ({items.length})
            </h3>

            <div className="review-items-mini-list">
              {items.map((i) => (
                <div key={i.cartItemId} className="review-item-mini">
                  <img
                    src={i.image}
                    alt={i.title}
                    className="review-item-mini-img"
                  />
                  <div className="review-item-mini-info">
                    <h5 className="review-item-mini-title">{i.title}</h5>
                    <span className="review-item-mini-meta">
                      Size: {i.selectedSize} | Qty: {i.quantity}
                    </span>
                  </div>
                  <span className="review-item-mini-price">
                    ${(i.price * i.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="summary-rows">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="summary-row discount-row">
                  <span>Discount</span>
                  <span>-₹{discount.toFixed(2)}</span>
                </div>
              )}
              <div className="summary-row">
                <span>Shipping</span>
                <span>
                  {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="summary-row">
                <span>Sales Tax</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="summary-row total-row">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>

            <div className="security-badge">
              <ShieldCheck size={18} color="var(--color-success)" />
              <span>Encrypted 256-bit checkout assurance</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
