import { useEffect, useState } from "react";
import JerseyTable from "../components/JerseyTable";

function Dashboard() {
  const [jerseys, setJerseys] = useState([]);

  useEffect(() => {
    // Fetch from backend later
    setJerseys([
      {
        id: 1,
        name: "Real Madrid Home 2024",
        type: "Player",
        category: "Club",
        price: 2799,
      },
    ]);
  }, []);

  return (
    <div>
      <h2>All Jerseys</h2>
      <JerseyTable jerseys={jerseys} />
    </div>
  );
}

export default Dashboard;
