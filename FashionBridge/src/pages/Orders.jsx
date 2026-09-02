import { useEffect, useState } from "react";

import { useAuth } from "../context/AuthContext";

import { getOrders } from "../services/api";

import "../styles/Orders.css";

function Orders() {
  const { user } = useAuth();

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user) return;

    getOrders().then((response) => {
      const userOrders = response.data.filter(
        (order) => order.userId === user.id,
      );

      setOrders(userOrders);
    });
  }, [user]);

  if (!user) {
    return (
      <div className="orders-page">
        <h2>Please login to view your orders.</h2>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <h1>My Orders</h1>

      {!orders.length ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order.id}>
            <h3>Order #{order.id}</h3>

            <p>Date: {order.date}</p>

            <p>Payment: {order.paymentMethod}</p>

            <p>Status: {order.orderStatus}</p>

            <h3>₹{order.total}</h3>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;
