import React from 'react';
import { Link } from 'react-router-dom';
<<<<<<< HEAD
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
=======
import { Github, X, Mail, ArrowUpRight } from 'lucide-react';
>>>>>>> 6baebf0b310b2ca9aa9fb97088a6de5546ba90ca

const Footer = () => {
  return (
    <footer className="relative w-full bg-[#030712] pt-24 pb-12 px-6 md:px-16 overflow-hidden">
<<<<<<< HEAD
      {/* Decorative background
      
      */}
=======
      {/* Decorative background glow to match the Bento theme */}
>>>>>>> 6baebf0b310b2ca9aa9fb97088a6de5546ba90ca
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="flex justify-content px-10 mb-20">
          
          {/* Brand Section */}
          <div className="space-y-8">
            <div className="flex items-center gap-4 group cursor-default">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500/40 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative p-2 bg-white/5 rounded-xl border border-white/10 backdrop-blur-md">
                  <img 
                    src="/src/assets/images/logo.png" 
                    alt="logo" 
                    className="w-10 h-10 object-contain"
                  />
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight">
                  <span className="bg-gradient-to-r from-white via-blue-100 to-blue-400 bg-clip-text text-transparent">
                    Study Tracker
                  </span>
                </h2>
                <div className="h-[2px] w-0 group-hover:w-full bg-blue-500/50 transition-all duration-500" />
              </div>
            </div>
            
            <p className="text-slate-400 text-lg leading-relaxed max-w-lg font-light">
              Master your curriculum with precision. The ultimate command center for 
              tracking exams, managing assignments, and <span className="text-blue-300/80">optimizing your study flow.</span>
            </p>
          </div>

          {/* Navigation Section */}
          <div className="col-span-1 md:col-span-3 md:ml-auto">
            <h4 className="text-white font-semibold mb-8 text-xs uppercase tracking-[0.2em] opacity-50">Platform</h4>
            <ul className="space-y-5">
              {[
                { name: 'Dashboard', path: '/' },
                { name: 'Exam Tracking', path: '/exams' },
                { name: 'Task Manager', path: '/assignments' },
                { name: 'Notes Vault', path: '/notes' },
                { name: 'Start Studying', path: '/timer' }
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="group flex items-center gap-2 text-slate-400 hover:text-white transition-all duration-300"
                  >
                    <span className="text-sm font-medium">{link.name}</span>
                    <ArrowUpRight size={14} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="col-span-1 md:col-span-3 md:ml-auto">
            <h4 className="text-white font-semibold mb-8 text-xs uppercase tracking-[0.2em] opacity-50">About Us</h4>
            <ul className="space-y-5">
                <li className="group flex items-center gap-2 text-slate-400 hover:text-white transition-all duration-300">
                    <span className="text-sm font-medium">Main Page</span>
                    <ArrowUpRight size={14} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                </li>
                <li className="group flex items-center gap-2 text-slate-400 hover:text-white transition-all duration-300">
                    <span className="text-sm font-medium">Services</span>
                    <ArrowUpRight size={14} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                </li>
                <li className="group flex items-center gap-2 text-slate-400 hover:text-white transition-all duration-300">
                    <span className="text-sm font-medium">Goals</span>
                    <ArrowUpRight size={14} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                </li>
                <li className="group flex items-center gap-2 text-slate-400 hover:text-white transition-all duration-300">
                    <span className="text-sm font-medium">Support</span>
                    <ArrowUpRight size={14} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                </li>
                <li className="group flex items-center gap-2 text-slate-400 hover:text-white transition-all duration-300">
                    <span className="text-sm font-medium">Leave a message</span>
                    <ArrowUpRight size={14} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                </li>
            </ul>
          </div>

          {/* Social Section */}
          <div className="col-span-1 md:col-span-3 md:ml-auto">
            <h4 className="text-white font-semibold mb-8 text-xs uppercase tracking-[0.2em] opacity-50">Connect</h4>
            <div className="flex gap-4">
              {[
<<<<<<< HEAD
                { Icon: Github, href: 'https://github.com/ibtihel11', label: 'GitHub' },
                { Icon: Linkedin, href: 'https://linkedin.com/in/ibtihel-yengui/', label: 'Linkedin' },
                { Icon: Mail, href: 'mailto:ibtihell.yengui@gmail.com', label: 'Email' }
=======
                { Icon: Github, href: '#', label: 'GitHub' },
                { Icon: X, href: '#', label: 'Twitter' },
                { Icon: Mail, href: '#', label: 'Email' }
>>>>>>> 6baebf0b310b2ca9aa9fb97088a6de5546ba90ca
              ].map(({ Icon, href, label }) => (
                <a 
                  key={label}
                  href={href} 
                  className="p-4 bg-white/5 rounded-2xl border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/5 hover:-translate-y-1 transition-all duration-300 group"
                  aria-label={label}
                >
                  <Icon size={22} className="text-slate-400 group-hover:text-blue-400 transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-6 text-[11px] font-bold tracking-[0.15em] text-slate-500 uppercase">
            <span>© 2026 STUDY TRACKER</span>
            <span className="w-1 h-1 bg-slate-800 rounded-full hidden md:block" />
            <span className="hidden md:block">Designed for Excellence</span>
          </div>
          
          <div className="flex gap-8">
            <a href="#" className="text-[10px] uppercase tracking-widest text-slate-600 hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-[10px] uppercase tracking-widest text-slate-600 hover:text-blue-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;