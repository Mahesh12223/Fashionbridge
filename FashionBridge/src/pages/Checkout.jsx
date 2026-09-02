import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { useCart } from "../context/CartContext";

import "../styles/Checkout.css";

function Checkout() {
  const { cart, totalPrice } = useCart();

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!cart.length) {
      alert("Cart is empty.");
      return;
    }

    localStorage.setItem("fashionbridge_checkout", JSON.stringify(form));

    navigate("/payment");
  };

  return (
    <div className="checkout-page">
      <form onSubmit={handleSubmit}>
        <h1>Checkout</h1>

        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <textarea
          name="address"
          placeholder="Delivery Address"
          value={form.address}
          onChange={handleChange}
          required
        />

        <input
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
          required
        />

        <input
          name="pincode"
          placeholder="Pincode"
          value={form.pincode}
          onChange={handleChange}
          required
        />

        <h2>Total: ₹{totalPrice}</h2>

        <button>Continue to Payment</button>
      </form>
    </div>
  );
}

export default Checkout;
