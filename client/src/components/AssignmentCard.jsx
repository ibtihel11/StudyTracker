import React from 'react';
import { Calendar, Clock, Trash2, Edit2, CheckCircle2, Circle, FileText } from "lucide-react";

export const AssignmentCard = ({ assignment, onDelete, onEdit, onToggleTask }) => {
  const tasks = assignment?.tasks || [];
  const daysLeft = Math.ceil((new Date(assignment.dueDate) - new Date()) / (1000 * 60 * 60 * 24));
  
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="group bg-white/5 border border-white/10 backdrop-blur-xl rounded-[2.5rem] p-8 hover:border-blue-500/30 transition-all duration-500 flex flex-col md:flex-row gap-8 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] 
  hover:-translate-y-2 
  hover:bg-white/[0.08] 
  hover:border-blue-500/40 
  hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]
  hover:shadow-blue-500/10">
      
      {/* Left Side: Info & Progress */}
      <div className="flex-1 space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <FileText size={16} className="text-blue-500" />
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Assignment</span>
            </div>
            <h3 className="text-3xl font-black text-white tracking-tight group-hover:text-blue-200 transition-colors">
              {assignment.title}
            </h3>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => onEdit(assignment)} 
              className="p-2 text-slate-500 hover:text-green-400 hover:bg-green-400/10 rounded-xl transition-all"
              title="Edit Assignment"
            >
              <Edit2 size={20} />
            </button>

            <button 
              onClick={() => onDelete(assignment.id)} 
              className="p-2 text-slate-600 hover:text-rose-400 hover:bg-rose-400/10 rounded-xl transition-all"
              title="Delete Assignment"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/5">
            <Calendar size={14} className="text-blue-500" />
            <span className="text-xs font-bold text-slate-300">{assignment.dueDate}</span>
          </div>
          <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${
            daysLeft <= 2 ? 'bg-rose-500/10 border-rose-500/20 text-rose-400' : 'bg-blue-500/10 border-blue-500/20 text-blue-400'
          }`}>
            <Clock size={14} />
            <span className="text-xs font-bold">{daysLeft === 1 ? 'Due Tomorrow' : `${daysLeft} Days Left`}</span>
          </div>
        </div>

        {/* Progress Gauge */}
        <div className="pt-4">
          <div className="flex justify-between items-end mb-3">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">Completion</span>
            <span className="text-3xl font-black text-white italic">{progress}%</span>
          </div>
          <div className="h-4 w-full bg-white/5 rounded-full p-1 border border-white/5">
            <div 
              className="h-full bg-gradient-to-r from-blue-600 to-indigo-400 rounded-full transition-all duration-700 shadow-[0_0_15px_rgba(59,130,246,0.3)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Right Side: Task Checklist */}
      <div className="flex-1 bg-white/5 rounded-3xl p-6 border border-white/5">
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Milestones</p>
        <div className="space-y-3">
          {tasks.map((task) => (
            <div 
              key={task.id}
              onClick={() => onToggleTask(assignment.id, task.id)}
              className={`flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all ${
                task.completed ? 'bg-blue-500/5 opacity-60' : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              {task.completed ? (
                <CheckCircle2 size={18} className="text-blue-500" />
              ) : (
                <Circle size={18} className="text-slate-600" />
              )}
              <span className={`text-sm font-medium ${task.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                {task.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};