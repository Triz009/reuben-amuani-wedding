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
      {/* Symmetrical Metallic-Gold Ornamental Filigree Scrollwork */}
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
    onOpen();
    window.setTimeout(() => {
      setUnmounted(true);
    }, 3250);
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
      {/* Left Split Widescreen Artwork Panel (Pure CSS 3.2s GPU transform) */}
      <div
        style={{
          willChange: 'transform',
          transform: isOpening ? 'translate3d(-102%, 0, 0)' : 'translate3d(0, 0, 0)',
          transition: 'transform 3.2s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="absolute inset-y-0 left-0 w-1/2 overflow-hidden bg-[#0C231B]"
      >
        <img
          src="./cover-arch-landscape.jpg"
          alt=""
          aria-hidden="true"
          decoding="sync"
          loading="eager"
          className="pointer-events-none h-full w-[200%] max-w-none object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-[#D8AF5A]/65 to-transparent" />
      </div>

      {/* Right Split Widescreen Artwork Panel (Pure CSS 3.2s GPU transform) */}
      <div
        style={{
          willChange: 'transform',
          transform: isOpening ? 'translate3d(102%, 0, 0)' : 'translate3d(0, 0, 0)',
          transition: 'transform 3.2s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="absolute inset-y-0 right-0 w-1/2 overflow-hidden bg-[#0C231B]"
      >
        <img
          src="./cover-arch-landscape.jpg"
          alt=""
          aria-hidden="true"
          decoding="sync"
          loading="eager"
          className="pointer-events-none -ml-[100%] h-full w-[200%] max-w-none object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-[#D8AF5A]/65 to-transparent" />
      </div>

      {/* Center Typography Inside the Sunlit Cream-Marble Arch (removed immediately on open so only transform animates) */}
      {!isOpening && (
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-between px-4 pt-20 pb-8 text-center sm:pt-28 sm:pb-10">
        {/* Spacer to align inside the inner cream-marble arch */}
        <div className="my-auto flex flex-col items-center pt-10 sm:pt-14">
          <FiligreeScrollwork />

          <h1 className="mt-3 flex flex-col items-center select-none">
            <span
              style={goldScriptStyle}
              className="px-3 text-5xl leading-[1.08] sm:text-6xl"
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
              className="my-0.5 font-serif text-xl font-medium tracking-[0.22em] sm:text-2xl"
            >
              — &amp; —
            </span>
            <span
              style={goldScriptStyle}
              className="px-3 text-5xl leading-[1.08] sm:text-6xl"
            >
              Amuani
            </span>
          </h1>

          <div className="mt-3">
            <FiligreeScrollwork flip />
          </div>
        </div>

        {/* Sleek Champagne-Gold & Deep-Emerald Pill Button Resting on Marble Steps */}
        <button
          type="button"
          onClick={handleOpenClick}
          className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#D8AF5A] bg-[#0C231B]/95 px-9 py-3.5 text-xs font-bold tracking-[0.24em] text-[#F3E2A9] uppercase shadow-[0_10px_26px_rgba(12,35,27,0.38)] transition-transform duration-200 hover:scale-[1.04] hover:bg-[#133529] active:scale-[0.97]"
        >
          Open Invitation
        </button>
      </div>
      )}
    </div>
  );
}
