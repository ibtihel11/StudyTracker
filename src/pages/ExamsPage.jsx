import React, { useState } from 'react';
import { ExamCard } from '../components/ExamCard'; // Adjust path as needed
import { Plus } from 'lucide-react';

const ExamsPage = () => {
  const [exams, setExams] = useState([
    { 
      id: "e1", 
      subject: "Linear Algebra", 
      date: "2026-03-10", 
      time: "09:00", 
      priority: "High", 
      chapters: [
        { id: "c1", title: "Vector Spaces", completed: true },
        { id: "c2", title: "Eigenvalues", completed: false },
        { id: "c3", title: "Inner Products", completed: false }
      ] 
    },
    { 
      id: "e2", 
      subject: "Thermodynamics", 
      date: "2026-03-25", 
      time: "14:00", 
      priority: "Medium", 
      chapters: [
        { id: "c4", title: "Laws of Thermo", completed: true },
        { id: "c5", title: "Entropy", completed: true }
      ] 
    }
  ]);

  const handleToggleChapter = (examId, chapterId) => {
    setExams(prev => prev.map(exam => {
      if (exam.id === examId) {
        return {
          ...exam,
          chapters: exam.chapters.map(ch => 
            ch.id === chapterId ? { ...ch, completed: !ch.completed } : ch
          )
        };
      }
      return exam;
    }));
  };

  const handleDeleteExam = (id) => {
    setExams(prev => prev.filter(exam => exam.id !== id));
  };

  return (
    <div className="min-h-screen pb-10 px-4 md:px-10 pt-18">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-16">
          <div>
            <h1 className="text-6xl font-black text-white mb-2">
              <span className="text-blue-200">Upcoming</span> <span className="text-blue-600">Exams</span>
            </h1>
            <p className="text-slate-500 font-bold ml-1 italic">Track your mastery chapter by chapter.</p>
          </div>
          <button className="bg-blue-600 p-5 rounded-[2rem] hover:rotate-90 transition-all duration-500 shadow-lg shadow-blue-600/20">
            <Plus className="text-white" size={28} />
          </button>
        </header>

        <div className="grid grid-cols-1 grid-cols-2 gap-6 md:gap-8 items-stretch">
          {exams.map(exam => (
            <ExamCard 
              key={exam.id} 
              exam={exam} 
              onDelete={handleDeleteExam}
              onToggleChapter={handleToggleChapter}
              onEdit={(exam) => console.log("Editing:", exam.subject)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExamsPage;