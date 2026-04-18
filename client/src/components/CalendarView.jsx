<<<<<<< HEAD
import React from 'react';

const CalendarView = ({ items }) => {
  const now = new Date();
  const month = now.getMonth();
  const year = now.getFullYear();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDayOfMonth }, (_, i) => i);

  return (
    <div className="w-full h-full text-white">
      {/* Weekday Headers */}
      <div className="grid grid-cols-7 mb-2 text-center text-[10px] text-slate-500 font-bold uppercase">
        {['s', 'm', 't', 'w', 't', 'f', 's'].map(d => <div key={d}>{d}</div>)}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {/* Padding for month start */}
        {blanks.map(b => <div key={`b-${b}`} className="h-8" />)}

        {/* Actual Days */}
        {days.map(day => {
          const isToday = day === now.getDate();
          
          const hasActivity = items.some(item => {
            const itemDate = new Date(item.dueDate);
            return itemDate.getDate() === day && 
                   itemDate.getMonth() === month && 
                   itemDate.getFullYear() === year;
          });

          return (
            <div 
              key={day}
              className={`h-8 flex flex-col items-center justify-center rounded-md text-xs relative transition-all
                ${isToday ? 'bg-blue-600/40 border border-blue-500 text-white font-bold' : 'hover:bg-white/5 text-slate-400'}`}
            >
              {day}
              {/* The "Activity Dot" */}
              {hasActivity && (
                <span className="absolute bottom-1 w-1 h-1 bg-blue-400 rounded-full shadow-[0_0_5px_#60a5fa]"></span>
              )}
=======
import React from "react";

const CalendarView = ({ events = [20, 22] }) => {
  const daysInMonth = 28; // February 2026
  const today = 18;
  const dayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <div className="w-full mt-4 select-none">
      {/* Weekday Labels */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {dayLabels.map((day) => (
          <div key={day} className="text-[10px] text-slate-500 font-bold text-center uppercase tracking-tighter">
            {day}
          </div>
        ))}
      </div>
      
      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1.5">
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
          const isToday = day === today;
          const hasEvent = events.includes(day);
          
          return (
            <div
              key={day}
              className={`aspect-square flex items-center justify-center rounded-lg border text-[11px] transition-all duration-300
                ${isToday 
                  ? 'bg-blue-600/20 border-blue-500/50 text-white font-bold shadow-[0_0_15px_rgba(37,99,235,0.2)]' 
                  : 'border-white/5 text-slate-400 hover:border-white/20 hover:bg-white/5'}
                ${hasEvent ? 'cursor-pointer' : ''}`}
            >
              <span className="relative">
                {day}
                {hasEvent && (
                  <span className="absolute -top-1 -right-2 w-1.5 h-1.5 bg-blue-400 rounded-full shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
                )}
              </span>
>>>>>>> 6baebf0b310b2ca9aa9fb97088a6de5546ba90ca
            </div>
          );
        })}
      </div>
    </div>
  );
};
<<<<<<< HEAD

=======
>>>>>>> 6baebf0b310b2ca9aa9fb97088a6de5546ba90ca
export default CalendarView;