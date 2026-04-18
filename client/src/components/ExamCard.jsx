import React from 'react';
import { Calendar, Clock, Trash2, Edit2, CheckSquare, Square } from "lucide-react";

export const ExamCard = ({ exam, onToggleTopic, onEdit, onDelete }) => {
  const totalTopics = exam.curriculum?.length || 0;
  const completedTopics = exam.curriculum?.filter(t => t.completed).length || 0;
  const readiness = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
  const now = new Date();
  const dueDate = new Date(exam.dueDate);
  const timeDiff = dueDate - now;
  const daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
  
  return (
    <div className="group bg-white/5 border border-white/10 backdrop-blur-xl rounded-[2.5rem] p-8 hover:border-blue-500/30 transition-all duration-500 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] 
    hover:-translate-y-2 
    hover:bg-white/[0.08] 
    hover:border-blue-500/40 
    hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]
    hover:shadow-blue-500/10">
      
      {/* Header */}
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-2xl font-black text-white group-hover:text-blue-200 transition-colors">
          {exam.title}
        </h3>
        {/* Actions Container */}
        <div className="flex gap-1">
          {/* MODIFY BUTTON */}
          <button 
            onClick={() => onEdit(exam)}
            className="p-2 text-slate-500 hover:text-green-400 hover:bg-green-400/10 rounded-xl transition-all duration-300"
            title="Edit Exam"
          >
            <Edit2 size={18} />
          </button>

          {/* DELETE BUTTON */}
          <button 
            onClick={() => onDelete(exam.id)}
            className="p-2 text-slate-500 hover:text-rose-400 hover:bg-rose-400/10 rounded-xl transition-all duration-300"
            title="Delete Exam"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <div className="mb-6">
        <span className={`text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full border ${
          daysLeft <= 3 ? 'text-rose-400 border-rose-400/20 bg-rose-400/5' : 'text-blue-400 border-blue-400/20 bg-blue-400/5'
        }`}>
          {daysLeft > 0 ? `${daysLeft} Days Left` : daysLeft === 0 ? "Today" : "Done"}
        </span>
      </div>

      {/* Chapter List */}
      <div className="space-y-3 mb-10">
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Curriculum</p>
        <div className="max-h-48 overflow-y-auto pr-2 custom-scrollbar">
          {exam.curriculum?.map((item, idx) => (
            <div 
              key={idx} 
              className="flex items-center gap-3 cursor-pointer group/item"
              onClick={() => onToggleTopic(exam._id, idx)}
            >
              {item.completed ? (
                <CheckSquare className="text-blue-500" size={20} />
              ) : (
                <Square className="text-slate-600 group-hover/item:text-slate-400" size={20} />
              )}
              
              <span className={`text-sm transition-colors ${
                item.completed ? 'text-slate-500 line-through' : 'text-slate-300 group-hover/item:text-white'
              }`}>
                {item.topic}
              </span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="pt-6 border-t border-white/10">
        <div className="flex justify-between items-end mb-3">
          <span className="text-[10px] text-slate-500 uppercase font-black tracking-tighter">Readiness</span>
          <span className="text-2xl font-black text-white italic">{readiness}%</span>
        </div>
        <div className="h-3 w-full bg-white/5 rounded-full p-0.5 border border-white/5">
          <div 
            className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full transition-all duration-1000 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
            style={{ width: `${readiness}%` }}
          />
        </div>
      </div>
    </div>
  );
};