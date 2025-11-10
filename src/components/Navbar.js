import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: 10, background: "#ddd" }}>
      <Link to="/products">Products</Link> | <Link to="/cart">Cart</Link> |{" "}
      <Link to="/orders">Orders</Link> | <Link to="/login">Login</Link> |{" "}
      <Link to="/register">Register</Link>
    </nav>
  );
}
