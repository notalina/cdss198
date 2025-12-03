import React, { useState, useEffect } from 'react';
import { REFLECTION_TOPICS } from './constants';
import { Topic, MouseState, VelocityState } from './types';
import { SeaOtter } from './components/SeaOtter';
import { Lotus } from './components/Lotus';
import { ReflectionModal } from './components/ReflectionModal';
import { WaterCanvas } from './components/WaterCanvas';
import { SvgFilters } from './components/SvgFilters';

export default function App() {
  const [mousePos, setMousePos] = useState<MouseState>({ x: 0, y: 0 });
  const [velocity, setVelocity] = useState<VelocityState>({ x: 0, y: 0 });
  const [activeTopic, setActiveTopic] = useState<Topic | null>(null);
  
  // Custom cursor movement logic
  useEffect(() => {
    let lastTime = performance.now();
    let lastMouse = { x: 0, y: 0 };
    
    const handleMouseMove = (e: MouseEvent) => {
      const currentTime = performance.now();
      
      const vX = e.clientX - lastMouse.x;
      const vY = e.clientY - lastMouse.y;
      
      setMousePos({ x: e.clientX, y: e.clientY });
      setVelocity({ x: vX, y: vY });
      
      lastMouse = { x: e.clientX, y: e.clientY };
      lastTime = currentTime;
    };

    // Handle Touch for mobile (simplified, just moves otter to touch point)
    const handleTouchMove = (e: TouchEvent) => {
       const touch = e.touches[0];
       const currentTime = performance.now();
       const vX = touch.clientX - lastMouse.x;
       const vY = touch.clientY - lastMouse.y;
       
       setMousePos({ x: touch.clientX, y: touch.clientY });
       setVelocity({ x: vX, y: vY });
       
       lastMouse = { x: touch.clientX, y: touch.clientY };
       lastTime = currentTime;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);
    
    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-stone-100 font-serif cursor-none select-none">
      
      {/* Global CSS for Animations and Fonts */}
      <style>{`
        .font-serif {
          font-family: 'Noto Serif SC', 'Playfair Display', serif;
        }
        
        /* Custom scrollbar for modal */
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f5f5f4; 
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #d6d3d1; 
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #a8a29e; 
        }

        .animate-fade-in-up {
            animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        .writing-vertical-rl {
            writing-mode: vertical-rl;
        }
      `}</style>
      
      {/* SVG Filters Definition */}
      <SvgFilters />
      
      {/* Dynamic Background */}
      <WaterCanvas mousePos={mousePos} />
      
      {/* Noise Overlay for Texture */}
      <div className="fixed inset-0 opacity-[0.04] pointer-events-none z-40 mix-blend-multiply" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>

      {/* Title / Header */}
      <div className="absolute top-8 left-8 z-30 pointer-events-none animate-fade-in-up">
        <h1 className="text-4xl md:text-5xl text-emerald-950/90 tracking-[0.2em] font-bold font-serif">
           Alina Zheng
        </h1>
        <div className="flex items-start gap-4 mt-6">
            <div className="h-16 w-[1px] bg-emerald-900/30"></div>
            <p className="text-stone-500 text-sm tracking-[0.3em] uppercase pt-1">
                Reflective Pond
            </p>
        </div>
      </div>
      
      {/* Instructions Overlay (Fades out gently) */}
      <div className="absolute bottom-10 left-10 z-30 pointer-events-none animate-pulse hidden md:block">
        <p className="text-stone-400/80 italic text-sm tracking-wider font-serif">
            Be the water. Move the otter. <br/>
            Click a lotus to reflect.
        </p>
      </div>

      {/* Lotus Container */}
      <div className="relative w-full h-full z-10">
        {REFLECTION_TOPICS.map((topic) => (
          <Lotus 
            key={topic.id} 
            topic={topic} 
            onClick={setActiveTopic} 
          />
        ))}
      </div>

      {/* Active Reflection Modal */}
      {activeTopic && (
        <ReflectionModal 
          topic={activeTopic} 
          onClose={() => setActiveTopic(null)} 
        />
      )}

      {/* The Sea Otter (Mouse Follower) - Only show on devices with hover capability usually, but we show always for visual fun */}
      <div className="hidden md:block">
         <SeaOtter mousePos={mousePos} velocity={velocity} />
      </div>

    </div>
  );
}