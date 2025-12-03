import React, { useState, useEffect, useRef } from 'react';
import { REFLECTION_TOPICS } from './constants';
import { Topic } from './types';
import { SeaOtter } from './components/SeaOtter';
import { Lotus } from './components/Lotus';
import { ReflectionModal } from './components/ReflectionModal';
import { WaterCanvas } from './components/WaterCanvas';
import { SvgFilters } from './components/SvgFilters';

export default function App() {
  // We use refs for raw inputs to avoid re-renders on every mouse move
  const mouseRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  
  // We only store the "Otter's" interpolated position in state for rendering
  // Initializing off-center to prevent "teleporting" look on load
  const [otterPos, setOtterPos] = useState({ x: -100, y: -100 });
  const [activeTopic, setActiveTopic] = useState<Topic | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  
  // Initialize and handle resize
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    
    // Set initial mouse pos to center
    mouseRef.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    setOtterPos({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Event Listeners for raw input (updating Refs only)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleTouchMove = (e: TouchEvent) => {
       const touch = e.touches[0];
       mouseRef.current = { x: touch.clientX, y: touch.clientY };
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);
    
    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  // Animation Loop: Smoothly interpolate Otter position towards Mouse Ref
  useEffect(() => {
    let rafId: number;
    
    const loop = () => {
      setOtterPos((prev) => {
        const target = mouseRef.current;
        const dx = target.x - prev.x;
        const dy = target.y - prev.y;
        
        // Linear Interpolation (Lerp) factor (0.1 = smooth, 0.9 = instant)
        const ease = 0.08; 
        
        // If very close, snap to avoid micro-jitters
        if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
            return prev;
        }

        return {
          x: prev.x + dx * ease,
          y: prev.y + dy * ease
        };
      });
      
      rafId = requestAnimationFrame(loop);
    };
    
    loop();
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-stone-100 font-serif cursor-none select-none">
      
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
            animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        .writing-vertical-rl {
            writing-mode: vertical-rl;
        }
      `}</style>
      
      <SvgFilters />
      
      {/* Water Canvas receives raw mouse ref for instant ripples */}
      <WaterCanvas mouseRef={mouseRef} />
      
      {/* Noise Overlay */}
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
      
      {/* Instructions Overlay */}
      <div className="absolute bottom-10 left-10 z-30 pointer-events-none animate-pulse hidden md:block">
        <p className="text-stone-400/80 italic text-sm tracking-wider font-serif">
            Be the water. Move the otter. <br/>
            Click a lotus to reflect.
        </p>
      </div>

      {/* Lotus Container */}
      <div className="relative w-full h-full z-10">
        {REFLECTION_TOPICS.map((topic, index) => (
          <Lotus 
            key={topic.id} 
            topic={topic} 
            index={index}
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

      {/* The Sea Otter - follows smooth 'otterPos' */}
      {/* Hidden on mobile to avoid obscuring touch targets */}
      {!isMobile && (
         <SeaOtter pos={otterPos} />
      )}

    </div>
  );
}