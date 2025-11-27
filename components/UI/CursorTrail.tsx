import React, { useEffect, useRef } from 'react';

const CursorTrail: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef({ x: 0, y: 0 });
  const lastSpawnRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef<any[]>([]);

  // Characters to drop
  const CHARS = "01XYZΩ∏∑∆";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    // Initialize cursor
    cursorRef.current = { x: width / 2, y: height / 2 };
    lastSpawnRef.current = { x: width / 2, y: height / 2 };

    const onMouseMove = (e: MouseEvent) => {
      cursorRef.current.x = e.clientX;
      cursorRef.current.y = e.clientY;
      
      // Distance check
      const dx = e.clientX - lastSpawnRef.current.x;
      const dy = e.clientY - lastSpawnRef.current.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      // Spawn code drops more frequently
      if (distance > 15) {
        addTextParticle(e.clientX, e.clientY);
        lastSpawnRef.current = { x: e.clientX, y: e.clientY };
      }
    };

    const addTextParticle = (x: number, y: number) => {
      particlesRef.current.push({
        x,
        y,
        life: 1.0,
        decay: 0.02 + Math.random() * 0.02,
        text: CHARS[Math.floor(Math.random() * CHARS.length)],
        size: 10 + Math.random() * 6,
        velY: 1 + Math.random() * 2 // Fall down like matrix code
      });
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Font settings
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < particlesRef.current.length; i++) {
        const p = particlesRef.current[i];
        
        ctx.font = `${p.size}px "Share Tech Mono", monospace`;
        
        // Matrix/Hacker green-cyan color
        const r = 0;
        const g = Math.floor(255 * p.life);
        const b = Math.floor(255 * p.life);
        
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.life})`; 
        ctx.fillText(p.text, p.x, p.y);

        // Physics
        p.y += p.velY; // Fall down
        p.life -= p.decay;

        if (p.life <= 0) {
          particlesRef.current.splice(i, 1);
          i--;
        }
      }

      // Custom Cursor Drawing
      const cx = cursorRef.current.x;
      const cy = cursorRef.current.y;

      // Inner bright dot
      ctx.beginPath();
      ctx.arc(cx, cy, 2, 0, Math.PI * 2);
      ctx.fillStyle = '#0ff';
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#0ff';
      ctx.fill();
      ctx.shadowBlur = 0; // Reset

      // Crosshair
      ctx.beginPath();
      ctx.moveTo(cx - 10, cy);
      ctx.lineTo(cx + 10, cy);
      ctx.moveTo(cx, cy - 10);
      ctx.lineTo(cx, cy + 10);
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.5)';
      ctx.stroke();

      requestAnimationFrame(render);
    };

    const animationId = requestAnimationFrame(render);
    window.addEventListener('mousemove', onMouseMove);
    
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-[100]"
    />
  );
};

export default CursorTrail;