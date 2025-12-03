import React, { useMemo } from 'react';
import { MouseState, VelocityState } from '../types';

interface SeaOtterProps {
  mousePos: MouseState;
  velocity: VelocityState;
}

export const SeaOtter: React.FC<SeaOtterProps> = ({ mousePos, velocity }) => {
  const rotation = useMemo(() => {
    // If stationary, keep previous rotation or default.
    // We only update if there is significant movement to avoid jitter
    if (Math.abs(velocity.x) < 0.1 && Math.abs(velocity.y) < 0.1) return 0;
    
    // Calculate angle in degrees
    const angle = Math.atan2(velocity.y, velocity.x) * (180 / Math.PI);
    return angle;
  }, [velocity]);

  // Adjust rotation:
  // The SVG is drawn with the head pointing UP (-90 degrees in math terms, or 0 degrees in CSS relative to upright).
  // Math.atan2(0,1) (Right) = 0 degrees.
  // To make Head Up align with Right, we need to add 90 degrees.
  const displayRotation = rotation + 90;

  return (
    <div 
      className="fixed pointer-events-none z-50 transition-transform duration-300 ease-out will-change-transform"
      style={{
        left: mousePos.x,
        top: mousePos.y,
        transform: `translate(-50%, -50%) rotate(${displayRotation}deg)`
      }}
    >
      <svg width="120" height="120" viewBox="0 0 200 200" className="opacity-90 drop-shadow-md">
        <g filter="url(#ink-wash)">
            {/* Body */}
            <path d="M60 140 C50 120, 50 80, 80 60 C100 45, 130 50, 140 70 C155 100, 140 150, 100 160 C80 165, 65 150, 60 140" fill="#785c53" />
            
            {/* Tail (floating behind) */}
            <path d="M100 160 Q 80 190, 110 195" stroke="#785c53" strokeWidth="15" strokeLinecap="round" fill="none" />
            
            {/* Head */}
            <ellipse cx="100" cy="65" rx="35" ry="30" fill="#8d6e63" />
            
            {/* Ears */}
            <circle cx="75" cy="50" r="8" fill="#5d4037" />
            <circle cx="125" cy="50" r="8" fill="#5d4037" />
            
            {/* Face Details */}
            <circle cx="90" cy="60" r="3" fill="#3E2723" />
            <circle cx="110" cy="60" r="3" fill="#3E2723" />
            <ellipse cx="100" cy="70" rx="8" ry="5" fill="#3E2723" />
            
            {/* Paws */}
            <circle cx="60" cy="110" r="12" fill="#8d6e63" />
            <circle cx="140" cy="110" r="12" fill="#8d6e63" />
            
            {/* Tummy light patch */}
            <ellipse cx="100" cy="115" rx="28" ry="38" fill="#d7ccc8" opacity="0.5" />
        </g>
      </svg>
      {/* Subtle glow underneath to separate from water */}
      <div className="absolute inset-0 bg-white/20 blur-xl -z-10 rounded-full scale-75"></div>
    </div>
  );
};