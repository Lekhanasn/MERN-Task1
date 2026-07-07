function Card({ name, price }) {
  return (
    <div style={{
      border: "1px solid black",
      padding: "15px",
      margin: "10px",
      width: "250px",
      borderRadius: "10px"
    }}>
      <h2>{name}</h2>
      <p>Price: ₹{price}</p>
    </div>
  );
}

export default Card;