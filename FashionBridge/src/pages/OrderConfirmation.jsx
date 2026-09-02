import { Link } from "react-router-dom";

import "../styles/Confirmation.css";

function OrderConfirmation() {
  const order = JSON.parse(localStorage.getItem("fashionbridge_last_order"));

  if (!order) {
    return (
      <div className="confirmation-page">
        <h1>No Order Found</h1>

        <Link to="/products">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="confirmation-page">
      <div className="confirmation-card">
        <div className="success-icon">✓</div>

        <h1>Order Confirmed!</h1>

        <p>Thank you for shopping with FashionBridge.</p>

        <div className="order-info">
          <p>Order ID: #{order.id}</p>

          <p>Customer: {order.customerName}</p>

          <p>Payment: {order.paymentMethod}</p>

          <p>Status: {order.orderStatus}</p>

          <p>Total: ₹{order.total}</p>
        </div>

        <div className="confirmation-buttons">
          <Link to="/orders">View Orders</Link>

          <Link to="/products">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}

export default OrderConfirmation;
