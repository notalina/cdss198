import React, { useRef, useEffect } from 'react';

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
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

export const WaterCanvas: React.FC<WaterCanvasProps> = ({ mouseRef }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const ripplesRef = useRef<Ripple[]>([]);
    const lastRipplePos = useRef({ x: 0, y: 0 });
    const frameRef = useRef(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d', { alpha: false }); // Optimize for no transparency on bg
        if (!ctx) return;

        let animationFrameId: number;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', resize);
        resize();

        const createRipple = (x: number, y: number, intensity: number) => {
            ripplesRef.current.push({
                x, y,
                age: 0,
                radius: 0,
                maxRadius: 40 + Math.random() * 60,
                intensity: intensity,
                speed: 1.5 + Math.random()
            });
        };

        const render = () => {
            frameRef.current++;
            
            // 1. Logic: Check mouse movement for new ripples
            // We poll the ref here instead of listening to events to sync with draw cycle
            const mx = mouseRef.current.x;
            const my = mouseRef.current.y;
            const dx = mx - lastRipplePos.current.x;
            const dy = my - lastRipplePos.current.y;
            const dist = Math.sqrt(dx*dx + dy*dy);

            if (dist > 30) {
                 createRipple(mx, my, 0.4);
                 lastRipplePos.current = { x: mx, y: my };
            }

            // 2. Draw Background
            const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
            gradient.addColorStop(0, '#f5f5f4'); // Stone 100
            gradient.addColorStop(1, '#e7e5e4'); // Stone 200
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // 3. Draw Ripples
            ctx.lineWidth = 1.5;
            
            for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
                const ripple = ripplesRef.current[i];
                ripple.age++;
                ripple.radius += ripple.speed;
                
                const lifePercent = ripple.age / 100;
                const alpha = Math.max(0, (1 - lifePercent) * ripple.intensity);

                if (lifePercent >= 1) {
                    ripplesRef.current.splice(i, 1);
                    continue;
                }

                ctx.beginPath();
                ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(6, 78, 59, ${alpha * 0.5})`; // Emerald tint
                ctx.stroke();
                
                // Secondary ring
                ctx.beginPath();
                ctx.arc(ripple.x, ripple.y, ripple.radius * 0.75, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(6, 78, 59, ${alpha * 0.2})`;
                ctx.stroke();
            }

            // 4. Random Ambient Ripples
            if (Math.random() > 0.97) {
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
    }, [mouseRef]);

    return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />;
};