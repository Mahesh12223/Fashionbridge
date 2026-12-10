import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import confetti from 'canvas-confetti';
import { CheckCircle, Package, ArrowRight, Truck, Home } from 'lucide-react';
import '../styles/checkout.css';

export const OrderSuccessPage = () => {
  const currentOrder = useSelector((state) => state.orders.currentOrder);

  useEffect(() => {
    try {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {}
  }, []);

  const orderId = currentOrder?.id || `ORD-${Date.now().toString().slice(-6)}`;
  const customerName = currentOrder?.customerName || 'Valued Customer';

  return (
    <div className="order-success-page">
      <div className="container">
        <div className="success-card">
          <div className="success-icon-wrap">
            <CheckCircle size={44} />
          </div>

          <span className="section-subtitle">Order Confirmed</span>
          <h1 className="heading-serif" style={{ fontSize: '2.4rem', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>
            Thank You, {customerName}!
          </h1>

          <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', maxWidth: '500px', margin: '0 auto' }}>
            Your tailored order has been received and is now being hand-packed by our atelier team.
          </p>

          <div className="success-order-id-badge">
            ORDER REFERENCE: {orderId}
          </div>

          <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-md)', margin: '1.5rem 0 2rem', textAlign: 'left' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Truck size={18} color="var(--color-primary)" /> Delivery Estimate: 3-5 Business Days
            </h4>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
              <span>Order Received: <b>Today</b></span>
              <span>Courier: <b>Express Premium Air</b></span>
              <span>Status: <b style={{ color: 'var(--color-success)' }}>Processing</b></span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/orders" className="btn btn-primary">
              <Package size={18} /> View Order History
            </Link>
            <Link to="/products?category=all" className="btn btn-outline">
              <Home size={18} /> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
