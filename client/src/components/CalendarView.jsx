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
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarView;