import React, { useEffect, useRef } from 'react';

const Background: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    // Starfield Logic
    const stars: { x: number; y: number; z: number; o: number }[] = [];
    const STAR_COUNT = 1000; // Increased count for density
    const SPEED = 25; // Much faster for Warp Speed feel

    // Initialize stars randomly in 3D space
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: (Math.random() - 0.5) * width * 2,
        y: (Math.random() - 0.5) * height * 2,
        z: Math.random() * width,
        o: Math.random() // random opacity seed
      });
    }

    const render = () => {
      // Create trails by not clearing completely, but for warp we clear and draw lines
      ctx.fillStyle = 'black'; 
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      stars.forEach((star) => {
        const prevZ = star.z;
        star.z -= SPEED;

        // Reset star if it passes the screen or gets too close
        if (star.z <= 1) {
          star.x = (Math.random() - 0.5) * width * 2;
          star.y = (Math.random() - 0.5) * height * 2;
          star.z = width;
          return; 
        }

        // Project 3D coordinates to 2D screen
        const k = 128.0 / star.z; // Depth perspective factor
        const px = star.x * k + cx;
        const py = star.y * k + cy;

        // Calculate previous position for streak effect
        const prevK = 128.0 / prevZ;
        const prevPx = star.x * prevK + cx;
        const prevPy = star.y * prevK + cy;

        if (px >= 0 && px <= width && py >= 0 && py <= height) {
          const size = (1 - star.z / width);
          const shade = Math.floor((1 - star.z / width) * 255);
          
          // Draw the star as a streak (Warp effect)
          ctx.beginPath();
          ctx.strokeStyle = `rgb(${shade}, ${shade}, ${shade + 50})`; // Bluish white
          ctx.lineWidth = size * 2;
          ctx.lineCap = 'round';
          ctx.moveTo(prevPx, prevPy);
          ctx.lineTo(px, py);
          ctx.stroke();
        }
      });

      requestAnimationFrame(render);
    };

    const animationId = requestAnimationFrame(render);

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none mix-blend-screen"
    />
  );
};

export default Background;