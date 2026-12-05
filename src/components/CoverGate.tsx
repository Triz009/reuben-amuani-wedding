import { useEffect, useState } from 'react';

interface CoverGateProps {
  isOpen: boolean;
  onOpen: () => void;
}

function LushCornerGarland({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      className={`pointer-events-none h-44 w-44 sm:h-60 sm:w-60 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="cgRose" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="62%" stopColor="#F6F0E4" />
          <stop offset="100%" stopColor="#D7CCB7" />
        </radialGradient>
        <linearGradient id="cgLeaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2E614E" />
          <stop offset="72%" stopColor="#16392C" />
          <stop offset="100%" stopColor="#D4AF37" />
        </linearGradient>
      </defs>

      {/* Sweeping Gold-Tipped Eucalyptus Foliage */}
      <path d="M10 198C36 130 82 78 188 30" stroke="#D4AF37" strokeOpacity="0.7" strokeWidth="1.4" />
      <path d="M22 146C6 122 12 94 36 88C42 112 36 132 22 146Z" fill="url(#cgLeaf)" stroke="#D4AF37" strokeOpacity="0.6" strokeWidth="0.8" />
      <path d="M62 104C44 80 50 52 76 46C80 70 74 90 62 104Z" fill="url(#cgLeaf)" stroke="#D4AF37" strokeOpacity="0.6" strokeWidth="0.8" />
      <path d="M112 68C96 44 106 20 134 18C136 42 126 58 112 68Z" fill="url(#cgLeaf)" stroke="#D4AF37" strokeOpacity="0.6" strokeWidth="0.8" />
      <path d="M164 40C156 18 172 4 198 10C190 28 178 36 164 40Z" fill="url(#cgLeaf)" stroke="#D4AF37" strokeOpacity="0.6" strokeWidth="0.8" />
      <path d="M78 134C98 118 124 122 132 144C110 148 92 144 78 134Z" fill="url(#cgLeaf)" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="0.8" />
      <path d="M36 184C54 172 78 178 82 198C62 200 46 194 36 184Z" fill="url(#cgLeaf)" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="0.8" />

      {/* Multi-Petal Garden Roses & Peonies */}
      <g transform="translate(56, 62)">
        <circle cx="0" cy="0" r="28" fill="url(#cgRose)" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="0.9" />
        <path d="M-18 -6C-12 -22 12 -22 18 -6C12 12 -12 12 -18 -6Z" fill="#FFFFFF" stroke="#C5A059" strokeOpacity="0.55" strokeWidth="0.8" />
        <path d="M-10 -3C-6 -13 6 -13 10 -3C6 7 -6 7 -10 -3Z" fill="#FAF4E6" stroke="#D4AF37" strokeOpacity="0.6" strokeWidth="0.7" />
        <circle cx="0" cy="-1" r="4" fill="#D4AF37" fillOpacity="0.7" />
      </g>

      <g transform="translate(114, 42) scale(0.9)">
        <circle cx="0" cy="0" r="24" fill="url(#cgRose)" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="0.9" />
        <path d="M-15 -5C-9 -18 9 -18 15 -5C9 9 -9 9 -15 -5Z" fill="#FFFFFF" stroke="#C5A059" strokeOpacity="0.5" strokeWidth="0.8" />
        <circle cx="0" cy="-1" r="3.5" fill="#D4AF37" fillOpacity="0.65" />
      </g>

      <g transform="translate(36, 122) scale(0.85)">
        <circle cx="0" cy="0" r="23" fill="url(#cgRose)" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="0.9" />
        <path d="M-14 -4C-8 -16 8 -16 14 -4C8 8 -8 8 -14 -4Z" fill="#FFFFFF" stroke="#C5A059" strokeOpacity="0.5" strokeWidth="0.8" />
        <circle cx="0" cy="-1" r="3" fill="#D4AF37" fillOpacity="0.65" />
      </g>

      {/* Jasmine Buds & Baby's Breath */}
      <path d="M168 62C176 50 190 48 196 58C186 64 176 66 168 62Z" fill="#FFFFFF" stroke="#C5A059" strokeOpacity="0.5" strokeWidth="0.7" />
      <path d="M48 164C54 152 68 148 74 158C66 164 56 166 48 164Z" fill="#FFFFFF" stroke="#C5A059" strokeOpacity="0.5" strokeWidth="0.7" />
      <circle cx="152" cy="24" r="3" fill="#FFFFFF" />
      <circle cx="162" cy="36" r="2.2" fill="#F3E2A9" />
      <circle cx="144" cy="48" r="2.4" fill="#FAF6EE" />
      <circle cx="24" cy="168" r="2.8" fill="#FFFFFF" />
      <circle cx="36" cy="178" r="2.2" fill="#F3E2A9" />
      <circle cx="94" cy="96" r="2.4" fill="#FFFFFF" />
    </svg>
  );
}

function ThickSideFloralCluster({ flip = false, className = '' }: { flip?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 180 320"
      fill="none"
      className={`pointer-events-none h-64 w-36 sm:h-80 sm:w-44 ${flip ? '-scale-x-100' : ''} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="sfPetal" cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F5EFE3" />
          <stop offset="100%" stopColor="#D6CCBA" />
        </radialGradient>
        <linearGradient id="sfLeaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2D604D" />
          <stop offset="76%" stopColor="#16392C" />
          <stop offset="100%" stopColor="#D4AF37" />
        </linearGradient>
      </defs>

      {/* Main Cascading Stems */}
      <path d="M138 308C98 242 86 166 102 64" stroke="#D4AF37" strokeOpacity="0.7" strokeWidth="1.5" />
      <path d="M114 246C68 214 44 174 42 120" stroke="#D4AF37" strokeOpacity="0.6" strokeWidth="1.2" />

      {/* Gold-Edged Eucalyptus Foliage */}
      <path d="M90 96C64 82 60 54 84 44C94 64 96 82 90 96Z" fill="url(#sfLeaf)" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="0.8" />
      <path d="M74 148C50 134 48 106 70 96C80 114 80 132 74 148Z" fill="url(#sfLeaf)" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="0.8" />
      <path d="M96 204C70 196 62 172 78 156C94 168 100 186 96 204Z" fill="url(#sfLeaf)" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="0.8" />
      <path d="M116 266C92 264 82 242 96 226C114 234 120 250 116 266Z" fill="url(#sfLeaf)" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="0.8" />
      <path d="M136 164C154 148 156 126 138 116C128 132 128 148 136 164Z" fill="url(#sfLeaf)" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="0.8" />

      {/* Top Lily Blossom */}
      <g transform="translate(96, 86)">
        <path d="M0 0C-22 -22 -40 -10 -26 12C-16 18 -6 12 0 0Z" fill="url(#sfPetal)" stroke="#C5A059" strokeOpacity="0.5" strokeWidth="0.8" />
        <path d="M0 0C-8 -32 16 -34 20 -8C14 2 6 4 0 0Z" fill="url(#sfPetal)" stroke="#C5A059" strokeOpacity="0.5" strokeWidth="0.8" />
        <path d="M0 0C24 -14 36 8 18 20C8 16 2 8 0 0Z" fill="url(#sfPetal)" stroke="#C5A059" strokeOpacity="0.5" strokeWidth="0.8" />
        <path d="M0 0C16 20 -2 34 -16 18C-10 8 -5 4 0 0Z" fill="url(#sfPetal)" stroke="#C5A059" strokeOpacity="0.5" strokeWidth="0.8" />
        <circle cx="0" cy="0" r="3.5" fill="#D4AF37" />
      </g>

      {/* Center Multi-Petal Peony */}
      <g transform="translate(114, 168)">
        <circle cx="0" cy="0" r="28" fill="url(#sfPetal)" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="0.9" />
        <path d="M-18 -5C-11 -21 11 -21 18 -5C11 12 -11 12 -18 -5Z" fill="#FFFFFF" stroke="#C5A059" strokeOpacity="0.55" strokeWidth="0.8" />
        <path d="M-9 -2C-4 -12 4 -12 9 -2C4 6 -4 6 -9 -2Z" fill="#FAF4E6" stroke="#D4AF37" strokeOpacity="0.65" strokeWidth="0.7" />
        <circle cx="0" cy="-1" r="3.5" fill="#D4AF37" />
      </g>

      {/* Secondary Garden Rose */}
      <g transform="translate(68, 206)">
        <circle cx="0" cy="0" r="20" fill="url(#sfPetal)" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="0.8" />
        <path d="M-12 -3C-7 -14 7 -14 12 -3C7 8 -7 8 -12 -3Z" fill="#FFFFFF" stroke="#C5A059" strokeOpacity="0.5" strokeWidth="0.7" />
        <circle cx="0" cy="-1" r="2.8" fill="#D4AF37" />
      </g>

      {/* Lower Lily & Rosebud */}
      <g transform="translate(124, 246)">
        <circle cx="0" cy="0" r="22" fill="url(#sfPetal)" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="0.8" />
        <path d="M-13 -4C-8 -15 8 -15 13 -4C8 8 -8 8 -13 -4Z" fill="#FFFFFF" stroke="#C5A059" strokeOpacity="0.5" strokeWidth="0.7" />
      </g>

      {/* Jasmine Buds & Baby's Breath */}
      <path d="M46 106C54 92 68 90 74 102C64 108 54 110 46 106Z" fill="#FFFFFF" stroke="#C5A059" strokeOpacity="0.5" strokeWidth="0.7" />
      <circle cx="48" cy="148" r="2.8" fill="#FFFFFF" />
      <circle cx="38" cy="160" r="2.2" fill="#F3E2A9" />
      <circle cx="56" cy="170" r="2.4" fill="#FAF6EE" />
      <circle cx="98" cy="46" r="2.8" fill="#FFFFFF" />
      <circle cx="110" cy="54" r="2.2" fill="#F3E2A9" />
      <circle cx="82" cy="252" r="2.6" fill="#FFFFFF" />
      <circle cx="72" cy="264" r="2.1" fill="#F3E2A9" />
    </svg>
  );
}

function OpulentBaseSpray() {
  return (
    <svg
      viewBox="0 0 340 84"
      fill="none"
      className="pointer-events-none mx-auto -mt-8 h-18 w-72 sm:-mt-9 sm:h-20 sm:w-84"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="bsRose" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F6F0E4" />
          <stop offset="100%" stopColor="#D7CCB7" />
        </radialGradient>
      </defs>

      <path d="M22 44C82 62 258 62 318 44" stroke="#D4AF37" strokeOpacity="0.75" strokeWidth="1.4" />
      {/* Left & Right Eucalyptus */}
      <path d="M74 48C52 36 48 22 68 18C84 26 84 38 74 48Z" fill="#173A2E" stroke="#D4AF37" strokeOpacity="0.6" strokeWidth="0.8" />
      <path d="M266 48C288 36 292 22 272 18C256 26 256 38 266 48Z" fill="#173A2E" stroke="#D4AF37" strokeOpacity="0.6" strokeWidth="0.8" />
      <path d="M110 54C92 44 88 30 106 26C120 34 120 44 110 54Z" fill="#2A5848" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="0.8" />
      <path d="M230 54C248 44 252 30 234 26C220 34 220 44 230 54Z" fill="#2A5848" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="0.8" />

      {/* Outer Roses */}
      <g transform="translate(96, 44)">
        <circle cx="0" cy="0" r="16" fill="url(#bsRose)" stroke="#C5A059" strokeOpacity="0.5" strokeWidth="0.8" />
        <path d="M-9 -2C-5 -10 5 -10 9 -2C5 6 -5 6 -9 -2Z" fill="#FFFFFF" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="0.6" />
      </g>
      <g transform="translate(244, 44)">
        <circle cx="0" cy="0" r="16" fill="url(#bsRose)" stroke="#C5A059" strokeOpacity="0.5" strokeWidth="0.8" />
        <path d="M-9 -2C-5 -10 5 -10 9 -2C5 6 -5 6 -9 -2Z" fill="#FFFFFF" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="0.6" />
      </g>

      {/* Mid Peonies */}
      <g transform="translate(136, 42)">
        <circle cx="0" cy="0" r="19" fill="url(#bsRose)" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="0.8" />
        <path d="M-11 -3C-6 -12 6 -12 11 -3C6 7 -6 7 -11 -3Z" fill="#FFFFFF" stroke="#C5A059" strokeOpacity="0.55" strokeWidth="0.7" />
      </g>
      <g transform="translate(204, 42)">
        <circle cx="0" cy="0" r="19" fill="url(#bsRose)" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="0.8" />
        <path d="M-11 -3C-6 -12 6 -12 11 -3C6 7 -6 7 -11 -3Z" fill="#FFFFFF" stroke="#C5A059" strokeOpacity="0.55" strokeWidth="0.7" />
      </g>

      {/* Center Grand Peony */}
      <g transform="translate(170, 40)">
        <circle cx="0" cy="0" r="24" fill="url(#bsRose)" stroke="#D4AF37" strokeOpacity="0.65" strokeWidth="0.9" />
        <path d="M-15 -4C-9 -17 9 -17 15 -4C9 9 -9 9 -15 -4Z" fill="#FFFFFF" stroke="#C5A059" strokeOpacity="0.6" strokeWidth="0.8" />
        <path d="M-7 -2C-3 -9 3 -9 7 -2C3 5 -3 5 -7 -2Z" fill="#FAF3E1" stroke="#D4AF37" strokeOpacity="0.7" strokeWidth="0.6" />
        <circle cx="0" cy="-1" r="3" fill="#D4AF37" />
      </g>

      {/* Baby's Breath Sprinkles */}
      <circle cx="48" cy="44" r="2.6" fill="#FFFFFF" />
      <circle cx="60" cy="52" r="2" fill="#F3E2A9" />
      <circle cx="292" cy="44" r="2.6" fill="#FFFFFF" />
      <circle cx="280" cy="52" r="2" fill="#F3E2A9" />
    </svg>
  );
}

const EMERALD_VELVET_BG =
  'radial-gradient(circle at 50% 42%, #183D31 0%, #0C231B 62%, #05110D 100%)';
const PLEATED_FOLDS_OVERLAY =
  'repeating-linear-gradient(90deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.02) 18px, rgba(255,255,255,0.03) 34px, rgba(0,0,0,0.24) 54px)';

export function CoverGate({ isOpen, onOpen }: CoverGateProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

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

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden ${
        isOpening ? 'pointer-events-none' : ''
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Cover"
    >
      {/* Left Pleated Velvet Theatre Curtain (Pure CSS 3.2s GPU transform) */}
      <div
        style={{
          willChange: 'transform',
          transform: isOpening ? 'translate3d(-102%, 0, 0)' : 'translate3d(0, 0, 0)',
          transition: 'transform 3.2s cubic-bezier(0.22, 1, 0.36, 1)',
          backgroundImage: `${PLEATED_FOLDS_OVERLAY}, ${EMERALD_VELVET_BG}`,
        }}
        className="absolute inset-y-0 left-0 w-1/2 overflow-hidden shadow-[14px_0_42px_rgba(0,0,0,0.65)]"
      >
        <div className="pointer-events-none absolute inset-y-3 left-3 right-0 border-y border-l border-[#D4AF37]/40 sm:inset-y-5 sm:left-5" />
        <LushCornerGarland className="absolute -top-4 -left-4" />
        <LushCornerGarland className="absolute -bottom-4 -left-4 -rotate-90" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[3px] bg-gradient-to-b from-transparent via-[#D4AF37]/75 to-transparent" />
      </div>

      {/* Right Pleated Velvet Theatre Curtain (Pure CSS 3.2s GPU transform) */}
      <div
        style={{
          willChange: 'transform',
          transform: isOpening ? 'translate3d(102%, 0, 0)' : 'translate3d(0, 0, 0)',
          transition: 'transform 3.2s cubic-bezier(0.22, 1, 0.36, 1)',
          backgroundImage: `${PLEATED_FOLDS_OVERLAY}, ${EMERALD_VELVET_BG}`,
        }}
        className="absolute inset-y-0 right-0 w-1/2 overflow-hidden shadow-[-14px_0_42px_rgba(0,0,0,0.65)]"
      >
        <div className="pointer-events-none absolute inset-y-3 right-3 left-0 border-y border-r border-[#D4AF37]/40 sm:inset-y-5 sm:right-5" />
        <LushCornerGarland className="absolute -top-4 -right-4 rotate-90" />
        <LushCornerGarland className="absolute -right-4 -bottom-4 rotate-180" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-transparent via-[#D4AF37]/75 to-transparent" />
      </div>

      {/* Warm Golden Candlelight Glow */}
      <div
        aria-hidden="true"
        style={{
          opacity: isOpening ? 0 : 1,
          transition: 'opacity 0.5s ease-out',
          background:
            'radial-gradient(circle, rgba(212,175,55,0.24) 0%, rgba(212,175,55,0.06) 52%, transparent 74%)',
        }}
        className="pointer-events-none absolute h-80 w-80 rounded-full sm:h-[28rem] sm:w-[28rem]"
      />

      {/* Center Grand Floral Arch & Typography */}
      <div
        style={{
          willChange: 'transform, opacity',
          opacity: isOpening ? 0 : 1,
          transform: isOpening ? 'scale(0.96)' : 'scale(1)',
          transition: 'opacity 0.55s ease-out, transform 0.55s ease-out',
        }}
        className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center px-6 text-center"
      >
        <p className="gold-text-shimmer-light text-[10px] font-semibold tracking-[0.34em] uppercase sm:text-xs">
          INNEIH SAWMNA · PLEASE JOIN US FOR THE
        </p>

        {/* Calligraphic "Wedding" + "of" */}
        <div className="relative z-30 -mb-6 mt-1 flex flex-col items-center sm:-mb-7">
          <span
            style={{ fontFamily: '"Great Vibes", cursive' }}
            className="gold-text-shimmer-light px-3 text-6xl leading-none sm:text-7xl"
          >
            Wedding
          </span>
          <span className="-mt-1.5 inline-flex items-center justify-center rounded-full border border-[#D4AF37]/85 bg-[#0C231B] px-4 py-0.5 font-serif text-sm italic text-[#F3E2A9] shadow-sm">
            of
          </span>
        </div>

        {/* Grand Frosted-Ivory Arch + Thick Cascading Side Flowers */}
        <div className="relative mt-1 flex w-64 items-center justify-center sm:w-72">
          <ThickSideFloralCluster className="absolute -bottom-3 -left-14 z-20 sm:-left-18" />
          <ThickSideFloralCluster flip className="absolute -right-14 -bottom-3 z-20 sm:-right-18" />

          <div
            className="relative z-10 flex aspect-[3/3.9] w-full flex-col items-center justify-center px-6 pt-10 pb-10 shadow-[0_22px_50px_rgba(0,0,0,0.42)]"
            style={{
              borderRadius: '9999px 9999px 0 0',
              backgroundColor: 'rgba(250, 246, 238, 0.97)',
              border: '2px solid #D4AF37',
            }}
          >
            <div
              className="pointer-events-none absolute inset-2"
              style={{
                borderRadius: '9999px 9999px 0 0',
                border: '1px solid rgba(197, 160, 89, 0.45)',
              }}
            />

            <svg viewBox="0 0 80 18" fill="none" className="mb-3 h-4 w-16 text-[#C5A059]" aria-hidden="true">
              <path d="M6 9H30 M50 9H74" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.6" />
              <path d="M40 2C36 6 36 12 40 16C44 12 44 6 40 2Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="0.8" />
            </svg>

            <h1 className="relative z-10 flex flex-col items-center font-serif text-[#0C231B]">
              <span className="text-4xl font-semibold tracking-wide sm:text-5xl">Reuben</span>
              <span className="my-1.5 text-5xl leading-none font-normal italic text-[#C5A059] sm:text-6xl">
                &amp;
              </span>
              <span className="text-4xl font-semibold tracking-wide sm:text-5xl">Amuani</span>
            </h1>

            <svg viewBox="0 0 80 18" fill="none" className="mt-3 h-4 w-16 text-[#C5A059]" aria-hidden="true">
              <path d="M6 9H30 M50 9H74" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.6" />
              <circle cx="40" cy="9" r="2.5" fill="currentColor" fillOpacity="0.7" />
            </svg>
          </div>
        </div>

        {/* Opulent Horizontal Base Floral Spray */}
        <div className="relative z-20">
          <OpulentBaseSpray />
        </div>

        {/* Elevated Gold-Trimmed "Open Invitation" Button */}
        <button
          type="button"
          onClick={handleOpenClick}
          className="btn-gold-shimmer mt-4 inline-flex cursor-pointer items-center justify-center rounded-full border border-[#FFF4CC]/75 px-9 py-3.5 text-xs font-bold tracking-[0.24em] text-[#05110D] uppercase shadow-[0_12px_28px_rgba(0,0,0,0.4)] transition-transform duration-200 hover:scale-[1.04] active:scale-[0.97]"
        >
          Open Invitation
        </button>
      </div>
    </div>
  );
}
