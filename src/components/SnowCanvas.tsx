import { useEffect, useRef } from 'react';

interface SnowCanvasProps {
  paused: boolean;
  variant?: 'emerald' | 'ivory';
}

interface Snowflake {
  x: number;
  y: number;
  size: number; // 14px to 34px
  speedY: number;
  speedX: number;
  swayPhase: number;
  swaySpeed: number;
  swayAmp: number;
  rotation: number;
  rotSpeed: number;
  opacity: number;
  isGold: boolean;
  twinklePhase: number;
}

function drawHexDendriticSnowflake(
  ctx: CanvasRenderingContext2D,
  radius: number,
  coreColor: string,
  outlineColor: string,
  lineWidth: number
) {
  const drawShape = (stroke: string, width: number) => {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Central crystal hexagon
    const hexR = radius * 0.24;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3 - Math.PI / 6;
      const hx = Math.cos(angle) * hexR;
      const hy = Math.sin(angle) * hexR;
      if (i === 0) ctx.moveTo(hx, hy);
      else ctx.lineTo(hx, hy);
    }
    ctx.closePath();
    ctx.stroke();

    // 6 branched dendritic arms
    for (let arm = 0; arm < 6; arm++) {
      ctx.save();
      ctx.rotate((arm * Math.PI) / 3);

      // Main spine
      ctx.beginPath();
      ctx.moveTo(0, -hexR * 0.85);
      ctx.lineTo(0, -radius);
      ctx.stroke();

      // Inner V-branches
      const b1 = radius * 0.46;
      const b1Len = radius * 0.3;
      ctx.beginPath();
      ctx.moveTo(0, -b1);
      ctx.lineTo(-b1Len * 0.74, -(b1 + b1Len * 0.68));
      ctx.moveTo(0, -b1);
      ctx.lineTo(b1Len * 0.74, -(b1 + b1Len * 0.68));
      ctx.stroke();

      // Outer V-branches
      const b2 = radius * 0.74;
      const b2Len = radius * 0.21;
      ctx.beginPath();
      ctx.moveTo(0, -b2);
      ctx.lineTo(-b2Len * 0.74, -(b2 + b2Len * 0.68));
      ctx.moveTo(0, -b2);
      ctx.lineTo(b2Len * 0.74, -(b2 + b2Len * 0.68));
      ctx.stroke();

      ctx.restore();
    }
  };

  // Dual-layer high-contrast outline + crisp icy core
  drawShape(outlineColor, lineWidth + 1.3);
  drawShape(coreColor, lineWidth);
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
      const size = 14 + Math.random() * 20; // 14px to 34px unmistakably crystalline
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -40 - Math.random() * 40,
        size,
        speedY: 0.45 + (size / 34) * 0.7 + Math.random() * 0.25,
        speedX: (Math.random() - 0.5) * 0.28,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.008 + Math.random() * 0.014,
        swayAmp: 0.4 + Math.random() * 0.65,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.013,
        opacity: 0.62 + Math.random() * 0.32,
        isGold: Math.random() < 0.25,
        twinklePhase: Math.random() * Math.PI * 2,
      };
    };

    const getTargetCount = (w: number, h: number) =>
      Math.min(46, Math.max(24, Math.floor((w * h) / 28000)));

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
      const isEmerald = variantRef.current === 'emerald';

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.swayPhase += f.swaySpeed;
        f.twinklePhase += 0.022;
        f.rotation += f.rotSpeed;
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.swayPhase) * f.swayAmp;

        if (f.y > height + 36) {
          f.y = -36;
          f.x = Math.random() * width;
        }
        if (f.x > width + 36) f.x = -36;
        if (f.x < -36) f.x = width + 36;

        const twinkle = 0.82 + 0.18 * Math.sin(f.twinklePhase);
        const alpha = Math.min(0.95, f.opacity * twinkle);

        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rotation);

        // Subtle slate-blue & champagne-gold drop shadow
        ctx.shadowBlur = 5;
        ctx.shadowColor = f.isGold
          ? 'rgba(197, 160, 89, 0.45)'
          : isEmerald
            ? 'rgba(197, 160, 89, 0.35)'
            : 'rgba(15, 36, 29, 0.35)';

        const coreColor = f.isGold
          ? `rgba(250, 236, 185, ${alpha})`
          : `rgba(255, 255, 255, ${Math.max(0.85, alpha)})`;

        const outlineColor = isEmerald
          ? f.isGold
            ? 'rgba(197, 160, 89, 0.42)'
            : 'rgba(15, 36, 29, 0.45)'
          : f.isGold
            ? 'rgba(156, 118, 44, 0.42)'
            : 'rgba(108, 128, 148, 0.42)';

        const radius = f.size * 0.5;
        const lineWidth = Math.max(1.05, f.size * 0.055);
        drawHexDendriticSnowflake(ctx, radius, coreColor, outlineColor, lineWidth);

        ctx.restore();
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
