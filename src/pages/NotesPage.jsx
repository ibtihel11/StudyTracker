import React, { useState } from "react";
import ScrollStack, { ScrollStackItem } from '../components/ScrollStack';
import { PlusCircle, BookOpen, ArrowUpRight } from "lucide-react";

const NotesPage = () => {
  const [notes, setNotes] = useState([
    { id: 1, title: "Quantum Physics", excerpt: "Study of matter and energy at the nanoscopic scale...", date: "Feb 17" },
    { id: 2, title: "Modern Architecture", excerpt: "The influence of Bauhaus on 21st-century skyscrapers...", date: "Feb 15" },
    { id: 3, title: "Organic Chemistry", excerpt: "Hydrocarbon chains and functional group reactivity...", date: "Feb 12" },
  ]);

  const [newNote, setNewNote] = useState({ title: "", content: "" });

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newNote.title) return;
    const note = {
      id: Date.now(),
      title: newNote.title,
      excerpt: newNote.content.substring(0, 60) + "...",
      date: "Just now"
    };
    setNotes([note, ...notes]);
    setNewNote({ title: "", content: "" });
  };

  return (
    <div className="min-h-screen pb-10 px-4 md:px-10 pt-18">
      <header className="flex justify-between items-center mb-16">
        <div>
          <h1 className="text-6xl font-black text-white mb-2">
            <span className="text-blue-200">Note</span><span className="text-blue-600">Vault</span>
          </h1>
          <p className="text-slate-500 font-bold ml-1 italic">Your recent notes, records and research results.</p>
        </div>
      </header>

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        <div className="order-1 lg:order-2 lg:sticky lg:top-32 h-fit mt-6">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-md shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <PlusCircle className="text-blue-500" size={28} />
              <h2 className="text-2xl font-bold text-white">New Note</h2>
            </div>
            
            <form onSubmit={handleAddNote} className="space-y-4">
              <input 
                type="text"
                placeholder="Title"
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                value={newNote.title}
                onChange={(e) => setNewNote({...newNote, title: e.target.value})}
              />
              <textarea 
                placeholder="Start typing your thoughts..."
                rows="4"
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
                value={newNote.content}
                onChange={(e) => setNewNote({...newNote, content: e.target.value})}
              />
              <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)]">
                Save Note
              </button>
            </form>
          </div>
        </div>

        {/* Left Section (Stack) */}
        <div className="order-2 lg:order-1 mt-0 lg:-mt-10"> 
          {/* Negative margin-top helps pull the stack up to align with the form */}
          <ScrollStack itemDistance={300} itemStackDistance={20}>
            {notes.map((note) => (
              <ScrollStackItem key={note.id}>
                <div className="flex flex-col h-full min-h-[250px]">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-blue-500/10 rounded-xl border border-blue-500/20">
                      <BookOpen className="text-blue-400" size={20} />
                    </div>
                    <span className="text-slate-500 text-xs font-medium">{note.date}</span>
                  </div>
                  
                  <h2 className="text-xl font-bold text-white mb-2">{note.title}</h2>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
                    {note.excerpt}
                  </p>
                  
                  <button className="mt-auto flex items-center gap-2 text-blue-400 text-sm font-semibold group hover:text-blue-300 transition-colors">
                    Read Full Note 
                    <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </div>
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>

      </div>
    </div>
  );
};

export default NotesPage;