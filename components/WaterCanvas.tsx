import React, { useRef, useEffect } from 'react';
import { MouseState } from '../types';

interface Ripple {
  x: number;
  y: number;
  age: number;
  radius: number;
  maxRadius: number;
  intensity: number;
  speed: number;
}

interface WaterCanvasProps {
  mousePos: MouseState;
}

export const WaterCanvas: React.FC<WaterCanvasProps> = ({ mousePos }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const ripplesRef = useRef<Ripple[]>([]);
    const lastPos = useRef<MouseState>({ x: 0, y: 0 });
    const frameRef = useRef(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', resize);
        resize();

        // Ripple Creation
        const createRipple = (x: number, y: number, intensity: number) => {
            ripplesRef.current.push({
                x, y,
                age: 0,
                radius: 0,
                maxRadius: 40 + Math.random() * 60,
                intensity: intensity,
                speed: 1 + Math.random()
            });
        };

        const render = () => {
            frameRef.current++;
            // Clear canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // 1. Draw Background Gradient (The Pond Water)
            const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
            gradient.addColorStop(0, '#f5f5f4'); // Stone 100
            gradient.addColorStop(1, '#e7e5e4'); // Stone 200
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // 2. Draw Subtle Noise/Texture Dots (Optional "Sand" at bottom)
            if (frameRef.current % 1 === 0) {
                 // Static noise can be expensive to draw every frame. 
                 // We rely on CSS overlay for noise instead.
            }

            // 3. Update and Draw Ripples
            ctx.lineWidth = 1.5;
            
            // Filter out dead ripples in place to avoid garbage collection spikes if possible, 
            // but splice is fine for this scale.
            for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
                const ripple = ripplesRef.current[i];
                ripple.age++;
                ripple.radius += ripple.speed;
                
                // Opacity fades as it gets older
                const lifePercent = ripple.age / 120;
                const alpha = Math.max(0, (1 - lifePercent) * ripple.intensity * 0.4);

                if (lifePercent >= 1) {
                    ripplesRef.current.splice(i, 1);
                    continue;
                }

                // Inner Ring
                ctx.beginPath();
                ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(6, 78, 59, ${alpha})`; // Emerald-900 tint
                ctx.stroke();
                
                // Outer Echo Ring (slower)
                ctx.beginPath();
                ctx.arc(ripple.x, ripple.y, ripple.radius * 0.8, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(6, 78, 59, ${alpha * 0.5})`;
                ctx.stroke();
            }

            // 4. Random ambient ripples (Raindrops or Fish)
            if (Math.random() > 0.98) { // Rare
                createRipple(
                    Math.random() * canvas.width,
                    Math.random() * canvas.height,
                    0.2
                );
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    // Effect to trigger ripples on mouse move
    useEffect(() => {
        const dx = mousePos.x - lastPos.current.x;
        const dy = mousePos.y - lastPos.current.y;
        const dist = Math.sqrt(dx*dx + dy*dy);

        // Only create ripple if moved enough pixels
        if (dist > 25) {
            const canvas = canvasRef.current;
            if(canvas) {
                ripplesRef.current.push({
                    x: mousePos.x,
                    y: mousePos.y,
                    age: 0,
                    radius: 5,
                    maxRadius: 50,
                    intensity: 0.3,
                    speed: 1.5
                });
            }
            lastPos.current = mousePos;
        }
    }, [mousePos]);

    return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />;
};