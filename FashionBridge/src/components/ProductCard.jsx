import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";

import { useWishlist } from "../context/WishlistContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const { toggleWishlist, isWishlisted } = useWishlist();

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} />

        <button
          className="wishlist-button"
          onClick={() => toggleWishlist(product)}
        >
          {isWishlisted(product.id) ? "❤️" : "🤍"}
        </button>
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>

        <p>{product.category}</p>

        <h4>₹{product.price}</h4>

        <div className="product-buttons">
          <Link to={`/products/${product.id}`}>View</Link>

          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
