import { useEffect, useRef } from 'react';

interface SnowCanvasProps {
  paused: boolean;
  variant?: 'emerald' | 'ivory';
}

interface Snowflake {
  x: number;
  y: number;
  size: number;
  spriteIdx: number;
  speedY: number;
  speedX: number;
  swayPhase: number;
  swaySpeed: number;
  swayAmp: number;
  rotation: number;
  rotSpeed: number;
  opacity: number;
}

const MAX_FLAKES = 38;
const SPRITE_SIZE = 72; // High-res offscreen sprite canvas size

function createSnowflakeSprite(
  coreColor: string,
  rimColor: string,
  accentGold: boolean
): HTMLCanvasElement {
  const off = document.createElement('canvas');
  off.width = SPRITE_SIZE;
  off.height = SPRITE_SIZE;
  const octx = off.getContext('2d');
  if (!octx) return off;

  const cx = SPRITE_SIZE / 2;
  const cy = SPRITE_SIZE / 2;
  const radius = SPRITE_SIZE * 0.4;

  octx.translate(cx, cy);
  octx.lineCap = 'round';
  octx.lineJoin = 'round';

  const strokeCrystal = (color: string, width: number) => {
    octx.strokeStyle = color;
    octx.lineWidth = width;

    // Central crystal hexagon
    const hexR = radius * 0.24;
    octx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3 - Math.PI / 6;
      const hx = Math.cos(angle) * hexR;
      const hy = Math.sin(angle) * hexR;
      if (i === 0) octx.moveTo(hx, hy);
      else octx.lineTo(hx, hy);
    }
    octx.closePath();
    octx.stroke();

    // 6 dendritic arms
    for (let arm = 0; arm < 6; arm++) {
      octx.save();
      octx.rotate((arm * Math.PI) / 3);

      octx.beginPath();
      octx.moveTo(0, -hexR * 0.85);
      octx.lineTo(0, -radius);
      octx.stroke();

      const b1 = radius * 0.46;
      const b1Len = radius * 0.3;
      octx.beginPath();
      octx.moveTo(0, -b1);
      octx.lineTo(-b1Len * 0.74, -(b1 + b1Len * 0.68));
      octx.moveTo(0, -b1);
      octx.lineTo(b1Len * 0.74, -(b1 + b1Len * 0.68));
      octx.stroke();

      const b2 = radius * 0.74;
      const b2Len = radius * 0.21;
      octx.beginPath();
      octx.moveTo(0, -b2);
      octx.lineTo(-b2Len * 0.74, -(b2 + b2Len * 0.68));
      octx.moveTo(0, -b2);
      octx.lineTo(b2Len * 0.74, -(b2 + b2Len * 0.68));
      octx.stroke();

      octx.restore();
    }
  };

  // Rim stroke first, then crisp core (pre-baked once on mount — zero per-frame shadowBlur)
  strokeCrystal(rimColor, 4.4);
  strokeCrystal(coreColor, 2.2);

  if (accentGold) {
    octx.fillStyle = 'rgba(212, 175, 55, 0.75)';
    octx.beginPath();
    octx.arc(0, 0, 2.2, 0, Math.PI * 2);
    octx.fill();
  }

  return off;
}

export function SnowCanvas({ paused, variant = 'ivory' }: SnowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    // Pre-render 3 crisp high-contrast 6-pointed snowflake sprites once
    const sprites = [
      createSnowflakeSprite('rgba(255, 255, 255, 0.96)', 'rgba(13, 38, 30, 0.34)', false),
      createSnowflakeSprite('rgba(255, 255, 255, 0.94)', 'rgba(197, 160, 89, 0.5)', true),
      createSnowflakeSprite('rgba(252, 246, 224, 0.95)', 'rgba(13, 38, 30, 0.28)', true),
    ];

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const createFlake = (randomY: boolean): Snowflake => {
      const size = 16 + Math.random() * 18;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -38 - Math.random() * 40,
        size,
        spriteIdx: Math.floor(Math.random() * sprites.length),
        speedY: 0.42 + (size / 34) * 0.65 + Math.random() * 0.22,
        speedX: (Math.random() - 0.5) * 0.25,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.008 + Math.random() * 0.013,
        swayAmp: 0.35 + Math.random() * 0.55,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.012,
        opacity: 0.65 + Math.random() * 0.3,
      };
    };

    const getTargetCount = (w: number, h: number) =>
      Math.min(MAX_FLAKES, Math.max(20, Math.floor((w * h) / 32000)));

    let flakes: Snowflake[] = Array.from({ length: getTargetCount(width, height) }, () =>
      createFlake(true)
    );

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nextCount = getTargetCount(width, height);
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

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.swayPhase += f.swaySpeed;
        f.rotation += f.rotSpeed;
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.swayPhase) * f.swayAmp;

        if (f.y > height + 36) {
          f.y = -36;
          f.x = Math.random() * width;
        }
        if (f.x > width + 36) f.x = -36;
        if (f.x < -36) f.x = width + 36;

        const half = f.size * 0.5;
        ctx.save();
        ctx.globalAlpha = f.opacity;
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rotation);
        ctx.drawImage(sprites[f.spriteIdx], -half, -half, f.size, f.size);
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [variant]);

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
