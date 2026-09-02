import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

import { addOrder } from "../services/api";

import "../styles/Payment.css";

function Payment() {
  const navigate = useNavigate();

  const { cart, totalPrice, clearCart } = useCart();

  const { user } = useAuth();

  const checkout = JSON.parse(localStorage.getItem("fashionbridge_checkout"));

  const [method, setMethod] = useState("UPI");

  const [upi, setUpi] = useState("");

  const [card, setCard] = useState({
    number: "",
    expiry: "",
    cvv: "",
  });

  const handlePayment = async (e) => {
    e.preventDefault();

    if (!checkout) {
      navigate("/checkout");
      return;
    }

    const order = {
      userId: user.id,

      customerName: checkout.name,

      phone: checkout.phone,

      address: checkout.address,

      city: checkout.city,

      pincode: checkout.pincode,

      items: cart,

      total: totalPrice,

      paymentMethod: method,

      paymentStatus: method === "COD" ? "Pending" : "Paid",

      orderStatus: "Confirmed",

      date: new Date().toLocaleString(),
    };

    try {
      const response = await addOrder(order);

      localStorage.setItem(
        "fashionbridge_last_order",
        JSON.stringify(response.data),
      );

      localStorage.removeItem("fashionbridge_checkout");

      clearCart();

      navigate("/order-confirmation");
    } catch (error) {
      console.error(error);

      alert("Payment failed.");
    }
  };

  return (
    <div className="payment-page">
      <div className="payment-container">
        <h1>Payment</h1>

        <h2>Amount: ₹{totalPrice}</h2>

        <div className="payment-methods">
          <label>
            <input
              type="radio"
              checked={method === "UPI"}
              onChange={() => setMethod("UPI")}
            />
            UPI
          </label>

          <label>
            <input
              type="radio"
              checked={method === "CARD"}
              onChange={() => setMethod("CARD")}
            />
            Card
          </label>

          <label>
            <input
              type="radio"
              checked={method === "COD"}
              onChange={() => setMethod("COD")}
            />
            Cash on Delivery
          </label>
        </div>

        <form onSubmit={handlePayment}>
          {method === "UPI" && (
            <input
              placeholder="UPI ID"
              value={upi}
              onChange={(e) => setUpi(e.target.value)}
              required
            />
          )}

          {method === "CARD" && (
            <>
              <input
                placeholder="Card Number"
                value={card.number}
                onChange={(e) =>
                  setCard({
                    ...card,
                    number: e.target.value,
                  })
                }
                required
              />

              <input
                placeholder="MM/YY"
                value={card.expiry}
                onChange={(e) =>
                  setCard({
                    ...card,
                    expiry: e.target.value,
                  })
                }
                required
              />

              <input
                placeholder="CVV"
                value={card.cvv}
                onChange={(e) =>
                  setCard({
                    ...card,
                    cvv: e.target.value,
                  })
                }
                required
              />
            </>
          )}

          {method === "COD" && <p>Pay when your order is delivered.</p>}

          <button>
            {method === "COD" ? "Place Order" : `Pay ₹${totalPrice}`}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Payment;
