import React, { useState } from 'react';
import { AssignmentCard } from '../components/AssignmentCard';
import { Plus, LayoutGrid } from 'lucide-react';

const AssignmentsPage = () => {
  const [assignments, setAssignments] = useState([
    { 
      id: "a1", 
      title: "History Thesis: The Cold War", 
      dueDate: "2026-03-05", 
      tasks: [
        { id: "t1", text: "Choose specific topic", completed: true },
        { id: "t2", text: "Find 5 academic sources", completed: true },
        { id: "t3", text: "Write introductory draft", completed: false },
        { id: "t4", text: "Peer review session", completed: false }
      ] 
    },
    { 
      id: "a2", 
      title: "UI/UX Design Prototype", 
      dueDate: "2026-03-12", 
      tasks: [
        { id: "t5", text: "Wireframing in Figma", completed: true },
        { id: "t6", text: "Define color palette", completed: false },
        { id: "t7", text: "Interactive prototype", completed: false }
      ] 
    }
  ]);

  const handleToggleTask = (assignmentId, taskId) => {
    setAssignments(prev => prev.map(item => {
      if (item.id === assignmentId) {
        return {
          ...item,
          tasks: item.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t)
        };
      }
      return item;
    }));
  };

  const handleDelete = (id) => setAssignments(prev => prev.filter(item => item.id !== id));

  return (
    <div className="min-h-screen pb-10 px-4 md:px-10 pt-18">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-16">
          <div>
            <h1 className="text-6xl font-black text-white mb-2">
              <span className="text-blue-200">Task</span><span className="text-blue-600">Track</span>
            </h1>
            <p className="text-slate-500 font-bold ml-1 italic">Break down your workload.</p>
          </div>
          <button className="bg-blue-600 p-5 rounded-[2rem] hover:rotate-90 transition-all duration-500 shadow-lg shadow-blue-600/20">
            <Plus className="text-white" size={28} />
          </button>
        </header>

        {/* Note the Grid Change: grid-cols-1 for bigger cards */}
        <div className="grid grid-cols-1 gap-10">
          {assignments.map(item => (
            <AssignmentCard 
            key={item.id} 
            assignment={item} 
            onDelete={handleDelete}
            onToggleTask={handleToggleTask}
            onEdit={(assignment) => console.log("Editing assignment:", assignment.title)} // Add this
          />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AssignmentsPage;