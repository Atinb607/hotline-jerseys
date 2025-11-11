import JerseyForm from "../components/JerseyForm";

function AddJersey() {
  const handleAddJersey = (data) => {
    console.log("New Jersey Data:", data);
    // Later: send data to backend API using axios.post()
  };

  return (
    <div>
      <h2>Add New Jersey</h2>
      <JerseyForm onSubmit={handleAddJersey} />
    </div>
  );
}

export default AddJersey;
