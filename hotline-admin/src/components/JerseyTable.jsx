function JerseyTable({ jerseys }) {
  return (
    <table border="1" cellPadding="8">
      <thead>
        <tr>
          <th>Name</th>
          <th>Type</th>
          <th>Category</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>
        {jerseys.map((j) => (
          <tr key={j.id}>
            <td>{j.name}</td>
            <td>{j.type}</td>
            <td>{j.category}</td>
            <td>₹{j.price}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default JerseyTable;
