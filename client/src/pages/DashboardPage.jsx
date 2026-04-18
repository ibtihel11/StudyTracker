import React, { useState } from "react";
import MagicBento from '../components/MagicBento';
import TextType from '../components/TextType';

const DashboardPage = () => {
  const [elements, setElements] = useState([
    { name: "D1", description: "X" },
    { name: "D2", description: "Y" },
  ]);

<<<<<<< HEAD
  const fetchItems = async () => {
    try {
        const response = await fetch('http://localhost:5000/api/items');
        const items = await response.json();

        const exams = items.filter(item => item.type === 'Exam');
        renderExams(exams);

        const assignments = items.filter(item => item.type === 'Assignment');
        renderAssignments(assignments);

    } catch (error) {
        console.error("Error fetching study data:", error);
    }
  };

  window.onload = fetchItems;
=======
>>>>>>> 6baebf0b310b2ca9aa9fb97088a6de5546ba90ca
  return (
      <div>
        <div className="max-w-[1400px] mx-auto px-6 mb-8 text-center text-blue-200 pt-18 pb-6">
          <div>
            <h1 className="text-6xl font-black text-white mb-2">
              <span className="text-blue-200">Your</span> <span className="text-blue-600">Study Lab</span>
            </h1>
            <div className="text-slate-500 font-bold ml-1 italic">
            <div className="max-w-[1400px] mx-auto px-6 mb-8">
            <TextType 
              text={["Don't forget to take a break once you're done <3"]}
              typingSpeed={100}
              pauseDuration={1500}
              showCursor
              cursorCharacter="_"
              texts={["Don't forget to take a break once you're done <3"]}
              deletingSpeed={50}
              variableSpeedEnabled={false}
              variableSpeedMin={60}
              variableSpeedMax={120}
              cursorBlinkDuration={0.5}
            />
            </div>
          </div>
        </div>
      </div>
      <MagicBento
        textAutoHide={true}
        enableStars
        enableSpotlight
        enableBorderGlow={true}
        enableTilt={false}
        enableMagnetism={false}
        clickEffect
        spotlightRadius={400}
        particleCount={12}
        glowColor="40, 149, 255"
        disableAnimations={false}
      />
    </div>
  );
};
export default DashboardPage;
