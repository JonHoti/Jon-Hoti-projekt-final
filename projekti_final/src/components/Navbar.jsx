import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { FaShoppingCart } from "react-icons/fa";
import "./Navbar.css";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">
          <img className="logo" src="logo.png"/>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Produktet</Link>
        </div>
      </div>

      <div className="nav-right">
        <Link to="/cart" className="cart-icon">
          <FaShoppingCart />
          <span className="cart-count">{cart.length}</span>
        </Link>

        <Link to="/login" className="login-btn">
          Login
        </Link>
      </div>
    </nav>
  );
}

