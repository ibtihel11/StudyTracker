import React, { useState } from "react";
import SubjectCard from "../components/SubjectCard";

const SubjectsPage = () => {
  const [subjects, setSubjects] = useState([
    { name: "Math", description: "Algebra and Geometry" },
    { name: "Physics", description: "Mechanics and Thermodynamics" },
  ]);

  return (
    <div>
      <h1>Subjects</h1>
      {subjects.map((sub, index) => (
        <SubjectCard key={index} subject={sub} />
      ))}
    </div>
  );
};

export default SubjectsPage;
