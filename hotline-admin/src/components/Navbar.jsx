import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ background: "#111", padding: "1rem", color: "#fff" }}>
      <h2 style={{ display: "inline-block", marginRight: "2rem" }}>Admin Panel</h2>
      <Link to="/" style={{ color: "#fff", marginRight: "1rem" }}>Dashboard</Link>
      <Link to="/add-jersey" style={{ color: "#fff", marginRight: "1rem" }}>Add Jersey</Link>
      <Link to="/manage-categories" style={{ color: "#fff", marginRight: "1rem" }}>Categories</Link>
      <Link to="/settings" style={{ color: "#fff" }}>Settings</Link>
    </nav>
  );
}

export default Navbar;
