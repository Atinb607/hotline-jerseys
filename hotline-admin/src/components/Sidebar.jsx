import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside style={{
      width: "220px",
      background: "#1b1b1b",
      color: "#fff",
      height: "100vh",
      padding: "1rem",
      position: "fixed",
      top: 0,
      left: 0
    }}>
      <h2 style={{ marginBottom: "2rem" }}>Admin Menu</h2>
      <nav style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <Link to="/" style={{ color: "#fff" }}>Dashboard</Link>
        <Link to="/add-jersey" style={{ color: "#fff" }}>Add Jersey</Link>
        <Link to="/manage-categories" style={{ color: "#fff" }}>Manage Categories</Link>
        <Link to="/settings" style={{ color: "#fff" }}>Settings</Link>
      </nav>
    </aside>
  );
}

export default Sidebar;
