import React, { useState } from 'react';
import { Topic } from '../types';

interface LotusProps {
  topic: Topic;
  index: number;
  onClick: (topic: Topic) => void;
}

export const Lotus: React.FC<LotusProps> = ({ topic, index, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  // Random animation delay based on index so they don't bob in sync
  const animationDelay = `${index * 0.7}s`;

  return (
    <div 
      className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
      style={{ left: `${topic.position.x}%`, top: `${topic.position.y}%` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        onClick(topic);
      }}
    >
      {/* Inner wrapper for Floating Animation */}
      <div 
        className="relative w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 flex items-center justify-center animate-float"
        style={{ animationDelay }}
      >
        
        {/* The Lily Pad (Base) */}
        <svg viewBox="0 0 100 100" className="absolute w-full h-full text-emerald-900/40 transition-transform duration-1000 ease-out group-hover:scale-110 group-hover:rotate-3">
           <g filter="url(#ink-wash)">
             {/* Main Leaf */}
             <path d="M50,50 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" fill="currentColor" />
             {/* Cutout/Veins */}
             <path d="M50,50 L50,95 M50,50 L20,80 M50,50 L80,80 M50,50 L10,50 M50,50 L90,50 M50,50 L20,20 M50,50 L80,20" stroke="#064e3b" strokeWidth="0.5" opacity="0.3" />
             {/* Dew Drop */}
             <circle cx="50" cy="50" r="3" fill="#fefce8" opacity="0.6" />
           </g>
        </svg>

        {/* The Flower (Animated) */}
        <div className="absolute z-10 transition-all duration-1000 ease-in-out pointer-events-none">
           <svg width="60" height="60" viewBox="0 0 100 100" className="overflow-visible">
             <defs>
               <linearGradient id={`petalGradient-${topic.id}`} x1="0" y1="1" x2="0" y2="0">
                 <stop offset="0%" stopColor="#fce7f3" /> {/* Light pink */}
                 <stop offset="100%" stopColor="#db2777" /> {/* Darker pink */}
               </linearGradient>
             </defs>
             
             {/* Closed Bud state */}
             <g className={`transition-all duration-700 ease-out origin-bottom ${isHovered ? 'opacity-0 scale-75' : 'opacity-100 scale-100'}`}>
                <path d="M50,80 C20,80 20,20 50,10 C80,20 80,80 50,80" fill={`url(#petalGradient-${topic.id})`} filter="url(#ink-wash)" stroke="#9d174d" strokeWidth="0.5" />
             </g>

             {/* Bloomed State - Layers of petals */}
             <g className={`transition-all duration-1000 ease-out origin-bottom ${isHovered ? 'opacity-100 scale-150 -translate-y-2' : 'opacity-0 scale-50'}`}>
                {/* Back Petals (Animated gentle sway) */}
                <g className="animate-pulse">
                    <path d="M50,80 C10,60 10,30 50,20 C90,30 90,60 50,80" fill="#fbcfe8" transform="rotate(-45 50 80)" filter="url(#ink-wash)" opacity="0.9"/>
                    <path d="M50,80 C10,60 10,30 50,20 C90,30 90,60 50,80" fill="#fbcfe8" transform="rotate(45 50 80)" filter="url(#ink-wash)" opacity="0.9"/>
                </g>
                {/* Front Petals */}
                <path d="M50,80 C20,70 20,30 50,10 C80,30 80,70 50,80" fill={`url(#petalGradient-${topic.id})`} filter="url(#ink-wash)" stroke="#9d174d" strokeWidth="0.2"/>
             </g>
           </svg>
        </div>

        {/* Label (Only visible on hover) */}
        <div className={`absolute top-[80%] left-1/2 transform -translate-x-1/2 transition-all duration-700 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="bg-stone-50/90 backdrop-blur-md px-4 py-2 rounded-sm border-l-2 border-rose-800 shadow-lg text-stone-800 font-serif whitespace-nowrap min-w-max">
                <span className="block text-[10px] uppercase tracking-widest text-rose-900/60 mb-1">Click to reflect</span>
                <span className="text-base font-medium">{topic.title}</span>
            </div>
        </div>

      </div>
    </div>
  );
};