import React, { useMemo, useRef, useEffect } from 'react';

interface SeaOtterProps {
  pos: { x: number; y: number };
}

export const SeaOtter: React.FC<SeaOtterProps> = ({ pos }) => {
  const prevPos = useRef(pos);
  
  // Calculate rotation based on velocity (change in position)
  const rotation = useMemo(() => {
    const dx = pos.x - prevPos.current.x;
    const dy = pos.y - prevPos.current.y;
    
    // Only update rotation if moving fast enough to determine direction
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
        return undefined; // Return undefined to keep previous rotation
    }
    
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);
    return angle;
  }, [pos.x, pos.y]); // Depend on primitives for stability

  // Store last valid rotation to prevent snapping to 0 when stopped
  const lastRotation = useRef(0);
  if (rotation !== undefined) {
      lastRotation.current = rotation;
  }

  // Update history
  useEffect(() => {
      prevPos.current = pos;
  });

  // Adjust for SVG orientation (Head is Up/-90deg in SVG space)
  const displayRotation = lastRotation.current + 90;

  return (
    <div 
      className="fixed pointer-events-none z-50 transition-transform duration-75 linear will-change-transform"
      style={{
        left: 0, 
        top: 0,
        // Translate using the prop position, then rotate
        transform: `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%) rotate(${displayRotation}deg)`
      }}
    >
      <svg width="120" height="120" viewBox="0 0 200 200" className="opacity-90 drop-shadow-lg">
        <g filter="url(#ink-wash)">
            {/* Body */}
            <path d="M60 140 C50 120, 50 80, 80 60 C100 45, 130 50, 140 70 C155 100, 140 150, 100 160 C80 165, 65 150, 60 140" fill="#785c53" />
            
            {/* Tail */}
            <path d="M100 160 Q 80 190, 110 195" stroke="#785c53" strokeWidth="15" strokeLinecap="round" fill="none" />
            
            {/* Head */}
            <ellipse cx="100" cy="65" rx="35" ry="30" fill="#8d6e63" />
            
            {/* Ears */}
            <circle cx="75" cy="50" r="8" fill="#5d4037" />
            <circle cx="125" cy="50" r="8" fill="#5d4037" />
            
            {/* Face */}
            <circle cx="90" cy="60" r="3" fill="#3E2723" />
            <circle cx="110" cy="60" r="3" fill="#3E2723" />
            <ellipse cx="100" cy="70" rx="8" ry="5" fill="#3E2723" />
            
            {/* Paws */}
            <circle cx="60" cy="110" r="12" fill="#8d6e63" />
            <circle cx="140" cy="110" r="12" fill="#8d6e63" />
            
            {/* Tummy */}
            <ellipse cx="100" cy="115" rx="28" ry="38" fill="#d7ccc8" opacity="0.5" />
        </g>
      </svg>
    </div>
  );
};