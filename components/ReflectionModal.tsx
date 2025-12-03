import React from 'react';
import { X } from 'lucide-react';
import { Topic } from '../types';

interface ReflectionModalProps {
  topic: Topic | null;
  onClose: () => void;
}

export const ReflectionModal: React.FC<ReflectionModalProps> = ({ topic, onClose }) => {
  if (!topic) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-stone-900/30 backdrop-blur-sm transition-opacity duration-500"
        onClick={onClose}
      ></div>
      
      {/* Modal Content */}
      <div 
        className="relative bg-[#fdfbf7] w-full max-w-2xl rounded-sm shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Decorative Border */}
        <div className="h-2 w-full bg-gradient-to-r from-stone-300 via-rose-900/40 to-stone-300"></div>

        {/* Paper Texture Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-50 mix-blend-multiply"
             style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.1'/%3E%3C/svg%3E")` }}>
        </div>

        {/* Decorative corner */}
        <div className="absolute top-6 right-6 text-stone-300/50 pointer-events-none">
           <svg width="60" height="60" viewBox="0 0 100 100">
             <path d="M5,5 L95,5 L95,95" fill="none" stroke="currentColor" strokeWidth="1" />
           </svg>
        </div>

        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-400 hover:text-rose-900 transition-colors z-10"
          aria-label="Close"
        >
          <X size={28} strokeWidth={1.5} />
        </button>

        <div className="p-8 md:p-12 overflow-y-auto custom-scrollbar">
            <div className="flex items-center gap-3 mb-6 text-rose-900/70">
            {topic.icon}
            <span className="text-xs tracking-[0.2em] uppercase font-serif font-bold">Reflection Card No. {topic.id}</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-serif text-stone-800 mb-4">{topic.title}</h2>
            
            <div className="relative pl-6 mb-8">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-stone-200"></div>
                <p className="text-xl text-stone-500 italic font-serif leading-relaxed">
                    "{topic.prompt}"
                </p>
            </div>

            <div className="prose prose-stone prose-lg font-serif leading-relaxed text-stone-700 max-w-none">
                {topic.content}
            </div>

            <div className="mt-12 flex justify-center">
                <button 
                    onClick={onClose}
                    className="group relative px-8 py-3 overflow-hidden rounded-full bg-stone-100 text-stone-600 shadow-sm transition-all hover:text-stone-900 hover:shadow-md border border-stone-200"
                >
                    <span className="relative z-10 font-serif text-sm tracking-widest uppercase">Return to Pond</span>
                    <div className="absolute inset-0 h-full w-full scale-0 rounded-full transition-all duration-300 group-hover:scale-100 group-hover:bg-stone-200/50"></div>
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};