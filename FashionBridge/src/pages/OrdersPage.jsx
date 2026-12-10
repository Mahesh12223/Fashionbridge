import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchOrders } from "../redux/slices/orderSlice";
import { Package, Truck, ArrowRight, MapPin } from "lucide-react";
import "../styles/orders.css";

export const OrdersPage = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const orders = useSelector((state) => state.orders.orders);

  useEffect(() => {
    dispatch(fetchOrders(user?.id));
  }, [dispatch, user]);

  return (
    <div className="orders-page">
      <div className="container">
        <h1 className="orders-page-title">My Orders History</h1>

        {orders.length === 0 ? (
          <div className="cart-empty-view">
            <Package className="cart-empty-icon" />
            <h2
              className="heading-serif"
              style={{ fontSize: "1.85rem", marginBottom: "0.5rem" }}
            >
              No Orders Placed Yet
            </h2>
            <p
              style={{
                color: "var(--color-text-muted)",
                fontSize: "0.95rem",
                marginBottom: "1.75rem",
              }}
            >
              When you purchase your favorite apparel, your tracking and receipt
              details will appear here.
            </p>
            <Link to="/products?category=all" className="btn btn-primary">
              Explore Collections <ArrowRight size={18} />
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order.id} className="order-history-card">
                {/* Header */}
                <div className="order-history-header">
                  <div className="order-header-meta">
                    <div>
                      <span>Order Placed</span>
                      <b>{new Date(order.orderDate).toLocaleDateString()}</b>
                    </div>
                    <div>
                      <span>Total Amount</span>
                      <b>₹{order.total?.toFixed(2)}</b>
                    </div>
                    <div>
                      <span>Ship To</span>
                      <b>
                        {order.shippingAddress?.fullName || order.customerName}
                      </b>
                    </div>
                    <div>
                      <span>Order #</span>
                      <b>{order.id}</b>
                    </div>
                  </div>

                  <span
                    className={`order-status-badge ${
                      order.status === "Delivered"
                        ? "order-status-delivered"
                        : "order-status-processing"
                    }`}
                  >
                    {order.status || "Processing"}
                  </span>
                </div>

                {/* Body */}
                <div className="order-history-body">
                  <div className="order-items-grid">
                    {order.items?.map((item, idx) => (
                      <div key={idx} className="order-history-item">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="order-history-item-img"
                        />
                        <div className="order-history-item-info">
                          <h4 className="order-history-item-title">
                            {item.title}
                          </h4>
                          <span className="order-history-item-meta">
                            Size: <b>{item.size || "Standard"}</b> | Color:{" "}
                            <b>{item.color || "Default"}</b> | Qty:{" "}
                            <b>{item.quantity}</b>
                          </span>
                        </div>
                        <span className="order-history-item-price">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="order-history-footer">
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.4rem",
                      }}
                    >
                      <MapPin size={16} /> Delivery:{" "}
                      {order.shippingAddress?.city},{" "}
                      {order.shippingAddress?.state}{" "}
                      {order.shippingAddress?.zipCode}
                    </span>
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.4rem",
                      }}
                    >
                      <Truck size={16} /> Courier: Premium Express Tracking
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;
