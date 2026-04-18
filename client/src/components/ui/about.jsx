import React, { useState } from 'react';
import { Target, Zap, Shield, BarChart3, MessageSquare, Send, User } from 'lucide-react';

const AboutSection = () => {
  const [comment, setComment] = useState("");

  const features = [
    { icon: <Target className="text-blue-400" size={24} />, title: "Precision Tracking", desc: "Monitor your grades and deadlines with surgical accuracy." },
    { icon: <Zap className="text-amber-400" size={24} />, title: "Instant Sync", desc: "Your schedule updates across all devices in real-time." },
    { icon: <BarChart3 className="text-emerald-400" size={24} />, title: "Analytics", desc: "Visualize your progress through intuitive charts." },
    { icon: <Shield className="text-purple-400" size={24} />, title: "Privacy", desc: "Your data is encrypted and private. Excellence is focused." }
  ];

  const fakeComments = [
    { name: "Ibtihel", text: "The bento layout is insane! Makes studying feel like a game.", time: "2h ago" },
    { name: "Emna", text: "Finally, a tracker that doesn't look like an Excel sheet.", time: "5h ago" },
    { name: "Ahmad", text: "The timer is such a great idea.", time: "12h ago" }
  ];

  return (
    <section className="py-24 px-6 md:px-16 mx-auto space-y-20">
      
      {/* Features Grid */}
      <div>
        <div className="mb-12 space-y-4">
          <h3 className="text-blue-500 font-bold uppercase tracking-[0.3em] text-sm">Features</h3>
          <h2 className="text-4xl font-bold text-white">Dominate your semester.</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={i} className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-blue-500/30 transition-all duration-500 group">
              <div className="mb-6 p-3 w-fit rounded-2xl bg-white/5 group-hover:bg-blue-500/10 transition-colors">
                {f.icon}
              </div>
              <h4 className="text-white font-bold text-xl mb-3">{f.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Comment Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-20 border-t border-white/5">
        
        {/* Left: Input Side */}
        <div className="lg:col-span-1 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest">
            <MessageSquare size={14} /> Community
          </div>
          <h3 className="text-3xl font-bold text-white">Leave a thought</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Have a feature request or just want to say hi? Let us know below.
          </p>
          
          <div className="relative group">
            <textarea 
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write your message..."
              className="w-full h-38 bg-white/5 border border-white/10 rounded-2xl p-4 text-white text-sm focus:outline-none focus:border-blue-500/50 transition-all placeholder:text-slate-600 resize-none"
            />
            <button className="absolute bottom-4 right-4 p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2 text-xs font-bold px-4 group-hover:scale-105">
              Send <Send size={14} />
            </button>
          </div>
        </div>

        {/* Right: Comment Feed */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-6">Recent Activity</h4>
          <div className="space-y-4">
            {fakeComments.map((c, i) => (
              <div key={i} className="flex gap-4 p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center shrink-0">
                  <User size={18} className="text-slate-300" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="text-white font-bold text-sm">{c.name}</span>
                    <span className="text-slate-600 text-[10px] uppercase font-bold tracking-tighter">{c.time}</span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};

export default AboutSection;