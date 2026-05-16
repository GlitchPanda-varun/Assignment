"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
}

interface ParticlesProps {
  className?: string;
  quantity?: number;
  color?: string;
  size?: number;
  staticity?: number;
  ease?: number;
  refresh?: boolean;
}

export function Particles({
  className = "",
  quantity = 50,
  color = "#ffffff",
  size = 0.4,
  staticity = 50,
  ease = 50,
}: ParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const context = useRef<CanvasRenderingContext2D | null>(null);
  const particles = useRef<Particle[]>([]);
  const mouse = useRef({ x: 0, y: 0 });
  const canvasSize = useRef({ w: 0, h: 0 });
  const dpr = typeof window !== "undefined" ? window.devicePixelRatio : 1;

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : { r: 255, g: 255, b: 255 };
  };

  const rgb = hexToRgb(color);

  const initCanvas = useCallback(() => {
    if (!canvasContainerRef.current || !canvasRef.current) return;
    const container = canvasContainerRef.current;
    canvasSize.current.w = container.offsetWidth;
    canvasSize.current.h = container.offsetHeight;
    canvasRef.current.width = canvasSize.current.w * dpr;
    canvasRef.current.height = canvasSize.current.h * dpr;
    canvasRef.current.style.width = `${canvasSize.current.w}px`;
    canvasRef.current.style.height = `${canvasSize.current.h}px`;
    context.current = canvasRef.current.getContext("2d");
    if (context.current) {
      context.current.scale(dpr, dpr);
    }
  }, [dpr]);

  const createParticles = useCallback(() => {
    particles.current = [];
    for (let i = 0; i < quantity; i++) {
      particles.current.push({
        x: Math.random() * canvasSize.current.w,
        y: Math.random() * canvasSize.current.h,
        vx: 0,
        vy: 0,
        size: Math.random() * 2 + size,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }
  }, [quantity, size]);

  const drawParticles = useCallback(() => {
    if (!context.current) return;
    context.current.clearRect(0, 0, canvasSize.current.w, canvasSize.current.h);
    particles.current.forEach((p) => {
      const dx = mouse.current.x - p.x;
      const dy = mouse.current.y - p.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const forceDirectionX = dx / distance;
      const forceDirectionY = dy / distance;
      const maxDistance = staticity;
      const force = (maxDistance - distance) / maxDistance;
      const directionX = force > 0 ? forceDirectionX : 0;
      const directionY = force > 0 ? forceDirectionY : 0;

      p.vx += directionX * force * 0.5;
      p.vy += directionY * force * 0.5;
      p.vx *= ease / 100;
      p.vy *= ease / 100;
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = canvasSize.current.w;
      if (p.x > canvasSize.current.w) p.x = 0;
      if (p.y < 0) p.y = canvasSize.current.h;
      if (p.y > canvasSize.current.h) p.y = 0;

      if (context.current) {
        context.current.beginPath();
        context.current.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        context.current.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${p.opacity})`;
        context.current.fill();
      }
    });
  }, [staticity, ease, rgb]);

  const [, setTick] = useState(0);

  useEffect(() => {
    initCanvas();
    createParticles();

    let animationId: number;
    const animate = () => {
      drawParticles();
      animationId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      initCanvas();
      createParticles();
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!canvasContainerRef.current) return;
      const rect = canvasContainerRef.current.getBoundingClientRect();
      mouse.current.x = e.clientX - rect.left;
      mouse.current.y = e.clientY - rect.top;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [initCanvas, createParticles, drawParticles]);

  return (
    <div ref={canvasContainerRef} className={className} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
