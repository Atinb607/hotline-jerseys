import { useState } from "react";

function JerseyForm({ onSubmit, initialData = {} }) {
  const [formData, setFormData] = useState({
    name: initialData.name || "",
    pictures: initialData.pictures?.join(", ") || "",
    price: initialData.price || "",
    type: initialData.type || "Fan",
    category: initialData.category || "Club",
    sizes: initialData.sizes?.join(", ") || "",
    description: initialData.description || "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formattedData = {
      ...formData,
      pictures: formData.pictures.split(",").map((p) => p.trim()),
      sizes: formData.sizes.split(",").map((s) => s.trim()),
    };

    onSubmit(formattedData);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "500px" }}>
      <input name="name" placeholder="Jersey Name" value={formData.name} onChange={handleChange} required />
      <input name="pictures" placeholder="Picture URLs (comma-separated)" value={formData.pictures} onChange={handleChange} />
      <input name="price" placeholder="Price (INR)" value={formData.price} onChange={handleChange} required type="number" />

      <select name="type" value={formData.type} onChange={handleChange}>
        <option>Fan</option>
        <option>Player</option>
        <option>Retro</option>
      </select>

      <select name="category" value={formData.category} onChange={handleChange}>
        <option>Club</option>
        <option>National Team</option>
      </select>

      <input name="sizes" placeholder="Sizes (comma-separated)" value={formData.sizes} onChange={handleChange} />
      <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} />

      <button type="submit" style={{ background: "#111", color: "#fff", padding: "0.5rem" }}>
        Save Jersey
      </button>
    </form>
  );
}

export default JerseyForm;
