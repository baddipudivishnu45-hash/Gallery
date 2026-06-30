import { useRef, useCallback } from 'react';

export function useParticles() {
  const animationFrameId = useRef(null);
  const particlesRef = useRef([]);

  const startParticles = useCallback((canvas, boxRect) => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Reset any ongoing animation
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
    }

    // Set canvas dimensions
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resizeCanvas();

    // Spawning 60 particles from the box area
    const count = 60;
    const particles = [];
    
    // We want the particles to spawn around the center of the memory box.
    // If boxRect is provided, we spawn them in that area. Otherwise, we spawn from the center of the canvas.
    const canvasRect = canvas.getBoundingClientRect();
    const spawnX = boxRect 
      ? (boxRect.left - canvasRect.left) + boxRect.width / 2 
      : canvas.width / 2;
    const spawnY = boxRect 
      ? (boxRect.top - canvasRect.top) + boxRect.height / 2 
      : canvas.height / 2 + 50;

    const colors = [
      '#FAF5EE', // Ivory/cream
      '#F0E6D3', // Parchment
      '#C9A84C', // Muted Gold
      '#FFEBAA', // Soft bright gold
    ];

    for (let i = 0; i < count; i++) {
      particles.push({
        x: spawnX + (Math.random() - 0.5) * (boxRect ? boxRect.width * 0.8 : 100),
        y: spawnY + (Math.random() - 0.5) * 20,
        radius: Math.random() * 2 + 2, // 2px to 4px
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 0.8, // subtle horizontal velocity
        vy: -Math.random() * 1.5 - 0.8, // upward drift
        alpha: 1,
        life: 2.5, // 2.5 seconds lifetime
        decay: 1 / (2.5 * 60), // decay per frame at ~60fps
        wobbleSpeed: Math.random() * 0.05 + 0.02,
        wobbleAmount: Math.random() * 1.2 + 0.3,
        wobblePhase: Math.random() * Math.PI * 2,
      });
    }

    particlesRef.current = particles;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      particlesRef.current.forEach((p) => {
        if (p.alpha > 0) {
          alive = true;
          // Apply upward drift
          p.y += p.vy;

          // Apply wobble on X axis
          p.wobblePhase += p.wobbleSpeed;
          p.x += p.vx + Math.sin(p.wobblePhase) * p.wobbleAmount;

          // Fade out
          p.alpha = Math.max(0, p.alpha - p.decay);

          // Draw particle
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = hexToRgba(p.color, p.alpha);
          ctx.shadowBlur = 4;
          ctx.shadowColor = p.color;
          ctx.fill();
        }
      });

      if (alive) {
        animationFrameId.current = requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    animate();
  }, []);

  const stopParticles = useCallback(() => {
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
    }
  }, []);

  return {
    startParticles,
    stopParticles,
  };
}

// Helper to convert hex to rgba
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
