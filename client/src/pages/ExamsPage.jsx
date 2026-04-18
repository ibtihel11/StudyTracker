import React, { useState, useEffect } from 'react';
import { ExamCard } from '../components/ExamCard';
import { Plus } from 'lucide-react';

const ExamsPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/items');
        const data = await response.json();
        setItems(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching exams:", error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleToggleTopic = async (examId, topicIndex) => {
    setItems(prev => prev.map(item => {
      if (item._id === examId) {
        const updatedCurriculum = [...item.curriculum];
        updatedCurriculum[topicIndex].completed = !updatedCurriculum[topicIndex].completed;
        return { ...item, curriculum: updatedCurriculum };
      }
      return item;
    }));

    // TODO: Add fetch(PATCH/PUT) call here to save to MongoDB
  };

  const handleEditExam = (exam) => {
    console.log("Editing:", exam.title);
    // Future: Open a modal with a form to edit exam details
  };

  const handleDeleteExam = async (id) => {
    setItems(prev => prev.filter(item => item._id !== id));

    try {
      await fetch(`http://localhost:5000/api/items/${id}`, {
        method: 'DELETE',
      });
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  if (loading) return <div className="p-10 text-white">Loading Exams...</div>;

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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
          {items.filter(i => i.type === 'Exam').map(exam => (
            <ExamCard 
              key={exam._id} 
              exam={exam} 
              onToggleTopic={handleToggleTopic}
              onEdit={handleEditExam}
              onDelete={handleDeleteExam}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExamsPage;