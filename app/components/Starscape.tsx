"use client";
import { useEffect, useRef } from "react";

interface Star {
  x: number; y: number; size: number; baseAlpha: number;
  twinkleSpeed: number; twinklePhase: number;
  driftX: number; driftY: number; isBright: boolean;
}

export default function Starscape() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    const stars: Star[] = [];
    for (let i = 0; i < 300; i++) {
      const isBright = i < 12;
      stars.push({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        size: isBright ? 2 + Math.random() * 2 : 0.5 + Math.random() * 1.5,
        baseAlpha: isBright ? 0.8 + Math.random() * 0.2 : 0.2 + Math.random() * 0.5,
        twinkleSpeed: 0.3 + Math.random() * 1.5,
        twinklePhase: Math.random() * Math.PI * 2,
        driftX: (Math.random() - 0.5) * 0.15, driftY: (Math.random() - 0.5) * 0.08,
        isBright,
      });
    }

    let animationId: number;
    const startTime = performance.now();

    const render = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const star of stars) {
        star.x += star.driftX * 0.016; star.y += star.driftY * 0.016;
        if (star.x < -5) star.x = canvas.width + 5;
        if (star.x > canvas.width + 5) star.x = -5;
        if (star.y < -5) star.y = canvas.height + 5;
        if (star.y > canvas.height + 5) star.y = -5;
        const twinkle = Math.sin(elapsed * star.twinkleSpeed + star.twinklePhase);
        const alpha = star.baseAlpha * (0.5 + 0.5 * twinkle);
        if (star.isBright) {
          const gradient = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.size * 4);
          gradient.addColorStop(0, `rgba(184, 204, 226, ${alpha * 0.6})`);
          gradient.addColorStop(0.5, `rgba(184, 204, 226, ${alpha * 0.15})`);
          gradient.addColorStop(1, `rgba(184, 204, 226, 0)`);
          ctx.fillStyle = gradient;
          ctx.beginPath(); ctx.arc(star.x, star.y, star.size * 4, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath(); ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2); ctx.fill();
      }
      animationId = requestAnimationFrame(render);
    };
    animationId = requestAnimationFrame(render);

    return () => { window.removeEventListener("resize", resize); cancelAnimationFrame(animationId); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0"
      style={{ background: "radial-gradient(ellipse at 50% 30%, #2D4A6F, #1B2838 60%, #0d1520)" }}
    />
  );
}
