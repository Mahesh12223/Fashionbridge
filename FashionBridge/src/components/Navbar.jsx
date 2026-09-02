import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

import "../styles/Navbar.css";

function Navbar() {
  const { user, logout } = useAuth();

  const { totalItems } = useCart();

  const { wishlist } = useWishlist();

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();

    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        FashionBridge
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/men">Men</Link>

        <Link to="/women">Women</Link>

        <Link to="/kids">Kids</Link>

        <Link to="/products">Products</Link>
      </div>

      <div className="nav-actions">
        <Link to="/wishlist">❤️ {wishlist.length}</Link>

        <Link to="/cart">🛒 {totalItems}</Link>

        {user ? (
          <>
            <Link to="/profile">Profile</Link>

            {user.role === "admin" && <Link to="/admin">Admin</Link>}

            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
