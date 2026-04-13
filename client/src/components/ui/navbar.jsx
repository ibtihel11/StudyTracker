import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  
  const navLinks = [
    { name: "Dashboard", to: "/" },
    { name: "Exams", to: "/exams" },
    { name: "Assignments", to: "/assignments" },
    { name: "Notes", to: "/notes" },
    { name: "Timer", to: "/timer" }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] 
  bg-[#030712] backdrop-blur-2xl
  border-b border-white/5 
  px-6 py-1 shadow-2xl">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
    
    <div className="w-full max-w-[1400px] mx-auto flex justify-between items-center px-6 md:px-8 py-3 md:py-4">
        
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-3 md:gap-5 group">
          <div className="relative shrink-0">
            <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full" />
            <div className="relative p-1 bg-white/5 rounded-lg border border-white/10">
              <img 
                src="/src/assets/images/logo.png" 
                alt="logo" 
                className="w-10 h-10 md:w-14 md:h-14 object-contain"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <h1 className="text-xl md:text-3xl font-bold tracking-tight leading-none">
              <span className="bg-gradient-to-r from-blue-200 to-[#66A3FF] bg-clip-text text-transparent">
                Study Tracker
              </span>
            </h1>
            <span className="hidden sm:block text-[10px] md:text-md text-blue-400/80 uppercase tracking-widest font-medium mt-1">
              Academic Assistance
            </span>
          </div>
        </Link>

        {/* Navigation */}
        <div className="hidden lg:flex gap-2 items-center">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.name}
                to={link.to}
                className={`relative px-4 py-2 rounded-xl text-lg font-medium transition-all duration-300 ${
                  isActive ? "text-[#66A3FF]" : "text-slate-400 hover:text-blue-200"
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute inset-0 bg-blue-500/10 border border-blue-500/30 rounded-xl shadow-[0_0_10px_rgba(102,163,255,0.2)]" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Mobile Toggle Button */}
        <button 
          className="lg:hidden p-2 text-blue-400 hover:bg-white/5 rounded-lg transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="lg:hidden absolute top-26 left-4 right-4 bg-black/90 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-3xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link key={link.name} to={link.to} onClick={() => setIsOpen(false)} className={`px-4 py-3 rounded-xl text-xl font-medium ${location.pathname === link.to ? "bg-blue-500/10 text-[#66A3FF] border border-blue-500/20" : "text-slate-400"}`}>
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}