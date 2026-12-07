import { useEffect, useRef, useState } from 'react';

interface CoverGateProps {
  onCurtainStart: () => void;
  onCurtainComplete: () => void;
}

function FiligreeScrollwork({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 220 38"
      fill="none"
      className={`pointer-events-none mx-auto h-7 w-40 sm:h-8 sm:w-48 ${flip ? 'rotate-180' : ''}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="scrollGold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8F6522" />
          <stop offset="50%" stopColor="#D8AF5A" />
          <stop offset="100%" stopColor="#8F6522" />
        </linearGradient>
      </defs>
      <path
        d="M14 24C36 24 52 12 76 14C92 16 98 28 84 30C74 31 68 24 76 20"
        stroke="url(#scrollGold)"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M206 24C184 24 168 12 144 14C128 16 122 28 136 30C146 31 152 24 144 20"
        stroke="url(#scrollGold)"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M84 18C96 8 104 6 110 14C116 6 124 8 136 18"
        stroke="url(#scrollGold)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <polygon points="110,18 114,23 110,28 106,23" fill="url(#scrollGold)" />
      <circle cx="52" cy="18" r="1.5" fill="url(#scrollGold)" />
      <circle cx="168" cy="18" r="1.5" fill="url(#scrollGold)" />
    </svg>
  );
}

export function CoverGate({ onCurtainStart, onCurtainComplete }: CoverGateProps) {
  const [unmounted, setUnmounted] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const leftRef = useRef<HTMLDivElement | null>(null);
  const rightRef = useRef<HTMLDivElement | null>(null);
  const desktopCenterRef = useRef<HTMLDivElement | null>(null);
  const mobileCtaRef = useRef<HTMLButtonElement | null>(null);
  const triggeredRef = useRef(false);

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    const img = new Image();
    img.src = isDesktop ? './cover-arch-landscape.jpg' : './cover-mobile.png';
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {
        // Ignore decode errors
      });
    }

    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, []);

  const handleOpenClick = () => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;

    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    if (rootRef.current) rootRef.current.style.pointerEvents = 'none';
    if (desktopCenterRef.current) desktopCenterRef.current.style.display = 'none';
    if (mobileCtaRef.current) mobileCtaRef.current.style.display = 'none';

    if (leftRef.current) leftRef.current.style.transform = 'translate3d(-101%, 0, 0)';
    if (rightRef.current) rightRef.current.style.transform = 'translate3d(101%, 0, 0)';

    onCurtainStart();

    window.setTimeout(() => {
      onCurtainComplete();
      setUnmounted(true);
    }, 8600);
  };

  if (unmounted) return null;

  const goldScriptStyle: React.CSSProperties = {
    fontFamily: '"Great Vibes", cursive',
    backgroundImage: 'linear-gradient(135deg, #9E722B 0%, #D8AF5A 48%, #8F6522 100%)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
  };

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-50 flex h-[100dvh] min-h-[100dvh] items-center justify-center overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Cover"
    >
      {/* Left Split Cover Half */}
      <div
        ref={leftRef}
        style={{
          willChange: 'transform',
          backfaceVisibility: 'hidden',
          transform: 'translate3d(0, 0, 0)',
          transition: 'transform 8.5s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="absolute inset-y-0 left-0 m-0 w-[calc(50%+1px)] overflow-hidden border-none bg-[#0C231B] p-0"
      >
        {/* Mobile Portrait Artwork (<768px) */}
        <img
          src="./cover-mobile.png"
          alt=""
          aria-hidden="true"
          decoding="sync"
          loading="eager"
          className="pointer-events-none block h-[100dvh] w-[200%] max-w-none object-cover object-center md:hidden"
        />
        {/* Desktop Landscape Artwork (>=768px) */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden h-full w-[200%] bg-[length:100%_100%] bg-center md:block"
          style={{ backgroundImage: "url('./cover-arch-landscape.jpg')" }}
        />
      </div>

      {/* Right Split Cover Half */}
      <div
        ref={rightRef}
        style={{
          willChange: 'transform',
          backfaceVisibility: 'hidden',
          transform: 'translate3d(0, 0, 0)',
          transition: 'transform 8.5s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="absolute inset-y-0 right-0 m-0 w-[calc(50%+1px)] overflow-hidden border-none bg-[#0C231B] p-0"
      >
        {/* Mobile Portrait Artwork (<768px) */}
        <img
          src="./cover-mobile.png"
          alt=""
          aria-hidden="true"
          decoding="sync"
          loading="eager"
          className="pointer-events-none -ml-[100%] block h-[100dvh] w-[200%] max-w-none object-cover object-center md:hidden"
        />
        {/* Desktop Landscape Artwork (>=768px) */}
        <div
          aria-hidden="true"
          className="pointer-events-none -ml-[100%] hidden h-full w-[200%] bg-[length:100%_100%] bg-center md:block"
          style={{ backgroundImage: "url('./cover-arch-landscape.jpg')" }}
        />
      </div>

      {/* Mobile CTA Button over the warm marble steps (<768px) */}
      <button
        ref={mobileCtaRef}
        type="button"
        onClick={handleOpenClick}
        className="fixed bottom-[max(2rem,env(safe-area-inset-bottom))] left-1/2 z-30 inline-flex min-h-[48px] -translate-x-1/2 cursor-pointer items-center justify-center rounded-full border border-[#C8A45D]/70 bg-[#14261E] px-10 py-3.5 text-xs font-bold tracking-[0.24em] whitespace-nowrap text-[#F3E2A9] uppercase shadow-[0_10px_28px_rgba(12,35,27,0.45)] transition-transform duration-200 hover:scale-[1.04] hover:bg-[#1B3328] active:scale-[0.97] md:hidden"
      >
        HMET RAWH
      </button>

      {/* Original Desktop Center Typography Inside Sunlit Cream-Marble Arch (>=768px) */}
      <div
        ref={desktopCenterRef}
        className="relative z-30 hidden h-full w-full flex-col items-center justify-between overflow-visible px-4 pt-24 pb-10 text-center md:flex"
      >
        <div className="my-auto flex flex-col items-center overflow-visible pt-10">
          <FiligreeScrollwork />

          <h1 className="mt-2 flex flex-col items-center overflow-visible select-none">
            <span
              style={goldScriptStyle}
              className="overflow-visible px-5 pt-4 pb-1 text-6xl leading-[1.35]"
            >
              Reubena
            </span>
            <span
              style={{
                backgroundImage: 'linear-gradient(135deg, #9E722B 0%, #D8AF5A 50%, #8F6522 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
              className="-my-1 font-serif text-2xl font-medium tracking-[0.22em]"
            >
              — &amp; —
            </span>
            <span
              style={goldScriptStyle}
              className="overflow-visible px-5 pt-3 pb-2 text-6xl leading-[1.35]"
            >
              Amuani
            </span>
          </h1>

          <div className="mt-1">
            <FiligreeScrollwork flip />
          </div>
        </div>

        <button
          type="button"
          onClick={handleOpenClick}
          className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#D8AF5A] bg-[#0C231B]/95 px-10 py-3.5 text-xs font-bold tracking-[0.24em] text-[#F3E2A9] uppercase shadow-[0_10px_26px_rgba(12,35,27,0.38)] transition-transform duration-200 hover:scale-[1.04] hover:bg-[#133529] active:scale-[0.97]"
        >
          Hmet Rawh
        </button>
      </div>
    </div>
  );
}
