import React from "react";

const ElementCard = ({ element }) => {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
      <h3>{element.name}</h3>
      <p>{element.description}</p>
    </div>
  );
};

export default ElementCard;
