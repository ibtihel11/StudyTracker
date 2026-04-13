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
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default CalendarView;