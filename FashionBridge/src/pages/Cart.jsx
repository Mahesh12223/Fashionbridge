import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";

import "../styles/Cart.css";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    totalPrice,
  } = useCart();

  if (cart.length === 0) {
    return (
      <div className="empty-page">
        <h1>Your Cart is Empty</h1>

        <Link to="/products">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.name} />

          <div>
            <h3>{item.name}</h3>

            <p>₹{item.price}</p>

            <button onClick={() => decreaseQuantity(item.id)}>-</button>

            <span> {item.quantity} </span>

            <button onClick={() => increaseQuantity(item.id)}>+</button>

            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
        </div>
      ))}

      <h2>Total: ₹{totalPrice}</h2>

      <Link to="/checkout">Proceed to Checkout</Link>
    </div>
  );
}

export default Cart;
