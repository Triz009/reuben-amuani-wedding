import { useEffect, useState } from 'react';

interface CoverGateProps {
  isOpen: boolean;
  onOpen: () => void;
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

function MobileVelvetDrape({ side }: { side: 'left' | 'right' }) {
  const isLeft = side === 'left';
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-y-0 z-20 w-12 sm:w-20 md:hidden ${
        isLeft ? 'left-0' : 'right-0'
      }`}
    >
      <svg
        viewBox="0 0 80 400"
        preserveAspectRatio="none"
        className={`h-full w-full ${isLeft ? '' : '-scale-x-100'}`}
      >
        <defs>
          <linearGradient id={`drape-${side}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#061610" />
            <stop offset="35%" stopColor="#123629" />
            <stop offset="70%" stopColor="#0B241B" />
            <stop offset="100%" stopColor="#184233" />
          </linearGradient>
        </defs>
        {/* Tied-back emerald velvet drape silhouette */}
        <path
          d="M0 0 H74 C60 90 52 165 34 228 C52 285 62 345 72 400 H0 Z"
          fill={`url(#drape-${side})`}
        />
        {/* Subtle vertical fabric fold highlights */}
        <path d="M18 0 C16 95 16 175 18 228 C20 295 22 350 24 400" stroke="#1E523F" strokeOpacity="0.45" strokeWidth="3" fill="none" />
        <path d="M40 0 C34 90 30 165 26 228 C34 290 42 350 48 400" stroke="#05110C" strokeOpacity="0.45" strokeWidth="3" fill="none" />
        {/* Gold cord & tassel tieback */}
        <path d="M0 226 Q20 232 36 226" stroke="#D8AF5A" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <circle cx="33" cy="233" r="3.5" fill="#D8AF5A" />
        <path d="M30 236 L36 236 L39 262 L27 262 Z" fill="#C5A059" />
      </svg>
    </div>
  );
}

export function CoverGate({ isOpen, onOpen }: CoverGateProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = './cover-arch-landscape.jpg';
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {
        // Ignore decode errors
      });
    }
  }, []);

  useEffect(() => {
    if (!isOpen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleOpenClick = () => {
    if (isOpening || isOpen) return;
    setIsOpening(true);
    // Delay audio fade-in & hero entrance by 150ms so curtain frame 1 never stutters
    window.setTimeout(() => {
      onOpen();
    }, 150);
    window.setTimeout(() => {
      setUnmounted(true);
    }, 2900);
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
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden ${
        isOpening ? 'pointer-events-none' : ''
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Cover"
    >
      {/* Left Split Artwork Panel (overlaps center by 1px so zero seam line when closed) */}
      <div
        style={{
          willChange: 'transform',
          transform: isOpening ? 'translate3d(-102%, 0, 0)' : 'translate3d(0, 0, 0)',
          transition: 'transform 2.8s cubic-bezier(0.25, 1, 0.5, 1)',
        }}
        className="absolute inset-y-0 left-0 m-0 w-[calc(50%+1px)] overflow-hidden border-none bg-[#0C231B] p-0"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none h-full w-[200%] bg-cover bg-center md:bg-[length:100%_100%]"
          style={{ backgroundImage: "url('./cover-arch-landscape.jpg')" }}
        />
        <MobileVelvetDrape side="left" />
      </div>

      {/* Right Split Artwork Panel (zero seam line when closed) */}
      <div
        style={{
          willChange: 'transform',
          transform: isOpening ? 'translate3d(102%, 0, 0)' : 'translate3d(0, 0, 0)',
          transition: 'transform 2.8s cubic-bezier(0.25, 1, 0.5, 1)',
        }}
        className="absolute inset-y-0 right-0 m-0 w-[calc(50%+1px)] overflow-hidden border-none bg-[#0C231B] p-0"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none -ml-[100%] h-full w-[200%] bg-cover bg-center md:bg-[length:100%_100%]"
          style={{ backgroundImage: "url('./cover-arch-landscape.jpg')" }}
        />
        <MobileVelvetDrape side="right" />
      </div>

      {/* Center Typography Inside the Sunlit Cream-Marble Arch */}
      {!isOpening && (
        <div className="relative z-30 flex h-full w-full flex-col items-center justify-between overflow-visible px-4 pt-16 pb-8 text-center sm:pt-24 sm:pb-10">
          <div className="my-auto flex flex-col items-center overflow-visible pt-6 sm:pt-10">
            <FiligreeScrollwork />

            <h1 className="mt-2 flex flex-col items-center overflow-visible select-none">
              <span
                style={goldScriptStyle}
                className="overflow-visible px-5 pt-4 pb-1 text-5xl leading-[1.35] sm:text-6xl"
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
                className="-my-1 font-serif text-xl font-medium tracking-[0.22em] sm:text-2xl"
              >
                — &amp; —
              </span>
              <span
                style={goldScriptStyle}
                className="overflow-visible px-5 pt-3 pb-2 text-5xl leading-[1.35] sm:text-6xl"
              >
                Amuani
              </span>
            </h1>

            <div className="mt-1">
              <FiligreeScrollwork flip />
            </div>
          </div>

          {/* Champagne-Gold & Deep-Emerald Pill Button: "Hmet Rawh" */}
          <button
            type="button"
            onClick={handleOpenClick}
            className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#D8AF5A] bg-[#0C231B]/95 px-10 py-3.5 text-xs font-bold tracking-[0.24em] text-[#F3E2A9] uppercase shadow-[0_10px_26px_rgba(12,35,27,0.38)] transition-transform duration-200 hover:scale-[1.04] hover:bg-[#133529] active:scale-[0.97]"
          >
            Hmet Rawh
          </button>
        </div>
      )}
    </div>
  );
}
