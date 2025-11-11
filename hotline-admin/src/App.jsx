import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import AddJersey from "./pages/AddJersey";
import EditJersey from "./pages/EditJersey";
import ManageCategories from "./pages/ManageCategories";
import Settings from "./pages/Settings";

function App() {
  return (
    <Router>
      <Sidebar />
      <main style={{ marginLeft: "240px", padding: "2rem" }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add-jersey" element={<AddJersey />} />
          <Route path="/edit-jersey/:id" element={<EditJersey />} />
          <Route path="/manage-categories" element={<ManageCategories />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
