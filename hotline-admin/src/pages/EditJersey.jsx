import { useParams } from "react-router-dom";
import JerseyForm from "../components/JerseyForm";

function EditJersey() {
  const { id } = useParams();

  const handleEditJersey = (data) => {
    console.log("Edited Jersey:", id, data);
    // Later: axios.put(`/api/jerseys/${id}`, data)
  };

  // Mock initial data (for now)
  const initialData = {
    name: "Real Madrid Home 2024",
    pictures: ["https://example.com/img1.jpg"],
    price: 2799,
    type: "Player",
    category: "Club",
    sizes: ["S", "M", "L", "XL"],
    description: "White home kit with gold trim.",
  };

  return (
    <div style={{ marginLeft: "240px" }}>
      <h2>Edit Jersey #{id}</h2>
      <JerseyForm onSubmit={handleEditJersey} initialData={initialData} />
    </div>
  );
}

export default EditJersey;
