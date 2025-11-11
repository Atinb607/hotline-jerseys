import { useState } from "react";

function ManageCategories() {
  const [categories, setCategories] = useState(["Club", "National Team"]);
  const [newCategory, setNewCategory] = useState("");

  const handleAdd = () => {
    if (newCategory && !categories.includes(newCategory)) {
      setCategories([...categories, newCategory]);
      setNewCategory("");
    }
  };

  const handleDelete = (category) => {
    setCategories(categories.filter((c) => c !== category));
  };

  return (
    <div style={{ marginLeft: "240px" }}>
      <h2>Manage Categories</h2>
      <div>
        <input
          type="text"
          placeholder="New Category"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
        />
        <button onClick={handleAdd}>Add</button>
      </div>
      <ul>
        {categories.map((cat) => (
          <li key={cat} style={{ marginTop: "10px" }}>
            {cat} <button onClick={() => handleDelete(cat)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ManageCategories;
