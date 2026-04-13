import React, { useState, useEffect, useCallback } from "react";
import { Play, Pause, RotateCcw, Coffee, Target, Clock, Bell } from "lucide-react";

const TimerPage = () => {
  const [seconds, setSeconds] = useState(25 * 60);
  const [totalTime, setTotalTime] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [sessionType, setSessionType] = useState("focus"); // 'focus' or 'break'
  const [mode, setMode] = useState("25"); // '25', '50', or 'custom'
  const [customValue, setCustomValue] = useState(15);

  // Function to determine next session lengths
  const getSessionLengths = useCallback(() => {
    if (mode === "25") return { focus: 25, break: 5 };
    if (mode === "50") return { focus: 50, break: 10 };
    return { focus: customValue, break: Math.ceil(customValue / 5) };
  }, [mode, customValue]);

  useEffect(() => {
    let interval = null;
    
    if (isActive && seconds > 0) {
      interval = setInterval(() => setSeconds((s) => s - 1), 1000);
    } 
    
    // THE AUTO-TRANSITION LOGIC
    else if (isActive && seconds === 0) {
      const lengths = getSessionLengths();
      
      if (sessionType === "focus") {
        setSessionType("break");
        const breakSeconds = lengths.break * 60;
        setTotalTime(breakSeconds);
        setSeconds(breakSeconds);
      } else {
        setSessionType("focus");
        const focusSeconds = lengths.focus * 60;
        setTotalTime(focusSeconds);
        setSeconds(focusSeconds);
      }
      
      console.log("Switching modes automatically!");
    }

    return () => clearInterval(interval);
  }, [isActive, seconds, sessionType, getSessionLengths]);

  const updateTimer = (mins, type) => {
    setIsActive(false);
    setMode(type);
    setSessionType("focus");
    setTotalTime(mins * 60);
    setSeconds(mins * 60);
  };

  const progress = ((totalTime - seconds) / totalTime) * 100;
  const formatTime = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-white/6 backdrop-blur-md border border-white/10 shadow-xl rounded-2xl">
      {/* Top Controls */}
      <div className="flex flex-col items-center gap-6 mb-16">
        <div className="flex p-1.5 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
          <button onClick={() => updateTimer(25, "25")} className={`px-12 py-2.5 rounded-xl text-sm font-bold transition-all ${mode === "25" ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:text-white"}`}>25 / 5</button>
          <button onClick={() => updateTimer(50, "50")} className={`px-12 py-2.5 rounded-xl text-sm font-bold transition-all ${mode === "50" ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:text-white"}`}>50 / 10</button>
          <button onClick={() => setMode("custom")} className={`px-8 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${mode === "custom" ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:text-white"}`}><Clock size={16} />Custom</button>
        </div>

        {mode === "custom" && (
          <div className="flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
            <input type="number" value={customValue} onChange={(e) => setCustomValue(e.target.value)} className="w-20 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-center font-bold focus:border-blue-500 focus:outline-none" />
            <button onClick={() => updateTimer(customValue, "custom")} className="bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 px-4 py-2 rounded-xl text-sm font-bold border border-blue-500/30">Set</button>
          </div>
        )}
      </div>

      {/* Timer Circle */}
      <div className="relative flex items-center justify-center w-80 h-80 md:w-[450px] md:h-[450px]">
        <svg className="absolute w-full h-full -rotate-90">
          <circle cx="50%" cy="50%" r="35%" className="fill-none stroke-white/5 stroke-[10px]" />
          <circle
            cx="50%" cy="50%" r="35%"
            className={`fill-none stroke-[10px] transition-all duration-1000 ease-linear ${sessionType === 'focus' ? 'stroke-blue-500' : 'stroke-emerald-500'}`}
            strokeDasharray="264%"
            strokeDashoffset={`${264 - (264 * progress) / 100}%`}
            strokeLinecap="round"
          />
        </svg>
        
        <div className="text-center z-10">
          <span className={`uppercase tracking-[0.3em] text-[10px] md:text-xs sm:text-xs font-black mb-4 block ${sessionType === 'focus' ? 'text-blue-400/50' : 'text-emerald-400/50'}`}>
            {sessionType === 'focus' ? 'Focus Session' : 'Rest Period'}
          </span>
          <div className="text-9xl md:text-8xl sm:text-5xl font-black text-white tabular-nums tracking-tighter leading-none">
            {formatTime(seconds)}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-8 mt-16">
        <button 
            onClick={() => { setIsActive(false); setSeconds(totalTime); }} 
            className={`w-24 h-24 flex items-center justify-center rounded-full transition-all duration-500 bg-white/5 border border-white/10 text-slate-500
                hover:bg-blue-600 hover:text-white hover:border-blue-400 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]`}
            >
            <RotateCcw size={28} />
        </button>

        <button onClick={() => setIsActive(!isActive)} className={`w-24 h-24 flex items-center justify-center rounded-full transition-all duration-300 ${isActive ? "bg-white/10 text-white border border-white/20" : "bg-blue-600 text-white shadow-[0_0_25px_rgba(37,99,235,0.4)]"}`}>
          {isActive ? <Pause size={40} className="sm:w-10" fill="currentColor" /> : <Play size={40} className="ml-2 sm:w-10" fill="currentColor" />}
        </button>

      </div>
    </div>
  );
};

export default TimerPage;