import React from "react";

const SubjectCard = ({ subject }) => {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
      <h3>{subject.name}</h3>
      <p>{subject.description}</p>
    </div>
  );
};

export default SubjectCard;
