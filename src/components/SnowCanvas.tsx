import { useEffect, useRef } from 'react';

interface SnowCanvasProps {
  paused: boolean;
  variant?: 'emerald' | 'ivory';
}

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  swayPhase: number;
  swaySpeed: number;
  opacity: number;
  isGold: boolean;
  twinklePhase: number;
}

export function SnowCanvas({ paused, variant = 'ivory' }: SnowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  const variantRef = useRef(variant);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    variantRef.current = variant;
  }, [variant]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const createFlake = (randomY: boolean): Snowflake => {
      const layer = Math.random();
      const radius = layer < 0.5 ? 1.1 + Math.random() * 1.1 : layer < 0.85 ? 1.8 + Math.random() * 1.4 : 2.8 + Math.random() * 1.5;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -10 - Math.random() * 40,
        radius,
        speedY: 0.32 + radius * 0.22 + Math.random() * 0.25,
        speedX: (Math.random() - 0.5) * 0.35,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.008 + Math.random() * 0.014,
        opacity: 0.28 + Math.random() * 0.52,
        isGold: Math.random() < 0.32,
        twinklePhase: Math.random() * Math.PI * 2,
      };
    };

    const targetCount = Math.min(85, Math.max(42, Math.floor((width * height) / 16000)));
    let flakes: Snowflake[] = Array.from({ length: targetCount }, () => createFlake(true));

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nextCount = Math.min(85, Math.max(42, Math.floor((width * height) / 16000)));
      if (flakes.length < nextCount) {
        while (flakes.length < nextCount) flakes.push(createFlake(true));
      } else if (flakes.length > nextCount) {
        flakes = flakes.slice(0, nextCount);
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const render = () => {
      if (pausedRef.current) {
        ctx.clearRect(0, 0, width, height);
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const isEmerald = variantRef.current === 'emerald';

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.swayPhase += f.swaySpeed;
        f.twinklePhase += 0.025;
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.swayPhase) * 0.35;

        if (f.y > height + 12) {
          f.y = -12;
          f.x = Math.random() * width;
        }
        if (f.x > width + 12) f.x = -12;
        if (f.x < -12) f.x = width + 12;

        const twinkle = 0.72 + 0.28 * Math.sin(f.twinklePhase);
        const alpha = f.opacity * twinkle;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);

        if (f.isGold) {
          ctx.fillStyle = isEmerald
            ? `rgba(212, 175, 55, ${alpha * 0.95})`
            : `rgba(197, 160, 89, ${alpha * 0.85})`;
        } else {
          ctx.fillStyle = isEmerald
            ? `rgba(255, 252, 245, ${alpha * 0.85})`
            : `rgba(255, 255, 255, ${alpha * 0.95})`;
          ctx.shadowColor = isEmerald ? 'rgba(212, 175, 55, 0.3)' : 'rgba(197, 160, 89, 0.35)';
          ctx.shadowBlur = f.radius > 2.2 ? 4 : 0;
        }

        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-40 transition-opacity duration-500 ${
        paused ? 'opacity-0' : 'opacity-100'
      }`}
    />
  );
}
