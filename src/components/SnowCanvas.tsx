import { useEffect, useRef } from 'react';

interface SnowCanvasProps {
  paused: boolean;
  variant?: 'emerald' | 'ivory';
}

interface Snowflake {
  x: number;
  y: number;
  size: number; // 6px to 22px for crystals, smaller for bokeh flurries
  kind: 'crystal' | 'bokeh';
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

function drawDendriticCrystal(
  ctx: CanvasRenderingContext2D,
  radius: number,
  strokeStyle: string,
  lineWidth: number
) {
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';

  for (let arm = 0; arm < 6; arm++) {
    ctx.save();
    ctx.rotate((arm * Math.PI) / 3);

    // Main crystalline spine
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -radius);
    ctx.stroke();

    // Outer dendritic branches
    const b1 = radius * 0.45;
    const b1Len = radius * 0.28;
    ctx.beginPath();
    ctx.moveTo(0, -b1);
    ctx.lineTo(-b1Len * 0.72, -(b1 + b1Len * 0.7));
    ctx.moveTo(0, -b1);
    ctx.lineTo(b1Len * 0.72, -(b1 + b1Len * 0.7));
    ctx.stroke();

    // Tip dendritic branches
    const b2 = radius * 0.74;
    const b2Len = radius * 0.2;
    ctx.beginPath();
    ctx.moveTo(0, -b2);
    ctx.lineTo(-b2Len * 0.72, -(b2 + b2Len * 0.7));
    ctx.moveTo(0, -b2);
    ctx.lineTo(b2Len * 0.72, -(b2 + b2Len * 0.7));
    ctx.stroke();

    ctx.restore();
  }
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
      const isCrystal = Math.random() < 0.56;
      const size = isCrystal
        ? 8 + Math.random() * 14 // 8px - 22px crisp 6-pointed crystals
        : 6 + Math.random() * 10; // 6px - 16px soft bokeh flurries

      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -28 - Math.random() * 40,
        size,
        kind: isCrystal ? 'crystal' : 'bokeh',
        speedY: isCrystal
          ? 0.42 + (size / 22) * 0.65 + Math.random() * 0.25
          : 0.35 + (size / 16) * 0.45 + Math.random() * 0.2,
        speedX: (Math.random() - 0.5) * 0.28,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.009 + Math.random() * 0.015,
        swayAmp: 0.35 + Math.random() * 0.55,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.014,
        opacity: isCrystal ? 0.52 + Math.random() * 0.38 : 0.22 + Math.random() * 0.28,
        isGold: Math.random() < 0.28,
        twinklePhase: Math.random() * Math.PI * 2,
      };
    };

    const getTargetCount = (w: number, h: number) =>
      Math.min(68, Math.max(36, Math.floor((w * h) / 21000)));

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
        f.twinklePhase += 0.025;
        f.rotation += f.rotSpeed;
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.swayPhase) * f.swayAmp;

        if (f.y > height + 26) {
          f.y = -26;
          f.x = Math.random() * width;
        }
        if (f.x > width + 26) f.x = -26;
        if (f.x < -26) f.x = width + 26;

        const twinkle = 0.78 + 0.22 * Math.sin(f.twinklePhase);
        const alpha = f.opacity * twinkle;

        ctx.save();
        ctx.translate(f.x, f.y);

        // Cool-ice & champagne-gold drop shadow so snow pops on both dark emerald & light ivory
        ctx.shadowBlur = 4;
        ctx.shadowColor = f.isGold
          ? 'rgba(197, 160, 89, 0.55)'
          : 'rgba(180, 195, 210, 0.65)';

        if (f.kind === 'crystal') {
          ctx.rotate(f.rotation);
          const strokeColor = f.isGold
            ? isEmerald
              ? `rgba(243, 226, 169, ${alpha})`
              : `rgba(186, 148, 72, ${Math.min(1, alpha * 0.95)})`
            : isEmerald
              ? `rgba(255, 255, 255, ${alpha})`
              : `rgba(255, 255, 255, ${Math.min(1, alpha * 1.05)})`;

          const radius = f.size * 0.5;
          const lineWidth = Math.max(0.95, f.size * 0.075);
          drawDendriticCrystal(ctx, radius, strokeColor, lineWidth);
        } else {
          // Soft bokeh snow flurry
          const r = f.size * 0.5;
          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
          if (f.isGold) {
            grad.addColorStop(0, `rgba(243, 226, 169, ${alpha})`);
            grad.addColorStop(0.55, `rgba(212, 175, 55, ${alpha * 0.45})`);
            grad.addColorStop(1, 'rgba(212, 175, 55, 0)');
          } else {
            grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
            grad.addColorStop(0.6, `rgba(232, 240, 248, ${alpha * 0.42})`);
            grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          }
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.fill();
        }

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
