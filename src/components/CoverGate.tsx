import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CoverGateProps {
  isOpen: boolean;
  onOpen: () => void;
}

function CornerFloralCascade({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      className={`pointer-events-none h-36 w-36 sm:h-48 sm:w-48 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="roseBloom" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F4EFE6" />
          <stop offset="100%" stopColor="#D6CCB8" />
        </radialGradient>
        <linearGradient id="goldLeaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2A5848" />
          <stop offset="70%" stopColor="#173A2E" />
          <stop offset="100%" stopColor="#D4AF37" />
        </linearGradient>
      </defs>

      {/* Gold-tipped Eucalyptus Leaves */}
      <path d="M18 148C34 106 62 74 114 48" stroke="#D4AF37" strokeOpacity="0.65" strokeWidth="1.2" />
      <path d="M26 116C12 96 18 74 36 68C40 88 38 104 26 116Z" fill="url(#goldLeaf)" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="0.7" />
      <path d="M58 84C42 64 48 40 68 34C72 56 68 72 58 84Z" fill="url(#goldLeaf)" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="0.7" />
      <path d="M98 58C86 38 96 18 118 18C118 38 110 50 98 58Z" fill="url(#goldLeaf)" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="0.7" />
      <path d="M68 116C84 104 106 108 114 126C96 130 80 126 68 116Z" fill="url(#goldLeaf)" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="0.7" />

      {/* Layered White Peony / Rose Blossoms */}
      <g transform="translate(46, 52)">
        <circle cx="0" cy="0" r="22" fill="url(#roseBloom)" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="0.8" />
        <path d="M-12 -4C-8 -16 8 -16 12 -4C8 8 -8 8 -12 -4Z" fill="#FFFDF9" stroke="#C5A059" strokeOpacity="0.45" strokeWidth="0.7" />
        <path d="M-6 -2C-3 -9 3 -9 6 -2C3 4 -3 4 -6 -2Z" fill="#F8F1E3" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="0.6" />
      </g>

      <g transform="translate(88, 34) scale(0.82)">
        <circle cx="0" cy="0" r="19" fill="url(#roseBloom)" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="0.8" />
        <path d="M-10 -3C-6 -13 6 -13 10 -3C6 6 -6 6 -10 -3Z" fill="#FFFDF9" stroke="#C5A059" strokeOpacity="0.45" strokeWidth="0.7" />
      </g>

      <g transform="translate(28, 96) scale(0.75)">
        <circle cx="0" cy="0" r="18" fill="url(#roseBloom)" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="0.8" />
        <path d="M-9 -3C-5 -12 5 -12 9 -3C5 6 -5 6 -9 -3Z" fill="#FFFDF9" stroke="#C5A059" strokeOpacity="0.45" strokeWidth="0.7" />
      </g>

      {/* Baby's Breath Sprigs */}
      <circle cx="128" cy="26" r="2.6" fill="#FAF6EE" />
      <circle cx="136" cy="36" r="2" fill="#F3E2A9" />
      <circle cx="118" cy="40" r="2.2" fill="#FFFFFF" />
      <circle cx="24" cy="130" r="2.4" fill="#FAF6EE" />
      <circle cx="34" cy="140" r="1.8" fill="#F3E2A9" />
    </svg>
  );
}

function SideFloralGarland({ flip = false, className = '' }: { flip?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 150 260"
      fill="none"
      className={`pointer-events-none h-52 w-32 sm:h-64 sm:w-36 ${flip ? '-scale-x-100' : ''} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="petalIvory" cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F5EFE4" />
          <stop offset="100%" stopColor="#D8CEBC" />
        </radialGradient>
        <linearGradient id="eucLeaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2A5848" />
          <stop offset="78%" stopColor="#16372C" />
          <stop offset="100%" stopColor="#D4AF37" />
        </linearGradient>
      </defs>

      {/* Cascading Stem & Gold-Tipped Eucalyptus */}
      <path d="M116 248C86 200 74 148 84 78" stroke="#D4AF37" strokeOpacity="0.65" strokeWidth="1.4" />
      <path d="M96 196C60 174 40 144 38 104" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="1.1" />

      <path d="M74 128C54 114 52 90 70 82C78 98 80 114 74 128Z" fill="url(#eucLeaf)" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="0.7" />
      <path d="M88 182C66 176 58 156 72 142C86 152 92 168 88 182Z" fill="url(#eucLeaf)" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="0.7" />
      <path d="M104 226C86 226 76 210 86 194C102 200 108 214 104 226Z" fill="url(#eucLeaf)" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="0.7" />

      {/* Winter Lily Blossom */}
      <g transform="translate(80, 92)">
        <path d="M0 0C-20 -20 -36 -10 -24 10C-14 16 -6 10 0 0Z" fill="url(#petalIvory)" stroke="#C5A059" strokeOpacity="0.45" strokeWidth="0.7" />
        <path d="M0 0C-8 -30 14 -32 18 -8C12 2 6 4 0 0Z" fill="url(#petalIvory)" stroke="#C5A059" strokeOpacity="0.45" strokeWidth="0.7" />
        <path d="M0 0C22 -14 34 6 16 18C8 14 2 8 0 0Z" fill="url(#petalIvory)" stroke="#C5A059" strokeOpacity="0.45" strokeWidth="0.7" />
        <path d="M0 0C16 18 -2 32 -14 16C-10 8 -5 4 0 0Z" fill="url(#petalIvory)" stroke="#C5A059" strokeOpacity="0.45" strokeWidth="0.7" />
        <circle cx="0" cy="0" r="3.2" fill="#D4AF37" />
      </g>

      {/* Lush White Peony / Rose */}
      <g transform="translate(96, 166)">
        <circle cx="0" cy="0" r="24" fill="url(#petalIvory)" stroke="#D4AF37" strokeOpacity="0.4" strokeWidth="0.8" />
        <path d="M-14 -4C-8 -18 8 -18 14 -4C8 10 -8 10 -14 -4Z" fill="#FFFFFF" stroke="#C5A059" strokeOpacity="0.5" strokeWidth="0.7" />
        <path d="M-7 -2C-3 -10 3 -10 7 -2C3 5 -3 5 -7 -2Z" fill="#FAF4E6" stroke="#D4AF37" strokeOpacity="0.6" strokeWidth="0.6" />
      </g>

      {/* Lower Rosebud & Baby's Breath */}
      <g transform="translate(62, 198)">
        <circle cx="0" cy="0" r="14" fill="url(#petalIvory)" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="0.7" />
        <circle cx="0" cy="0" r="6" fill="#FAF4E6" stroke="#C5A059" strokeOpacity="0.45" strokeWidth="0.6" />
      </g>
      <circle cx="44" cy="144" r="2.6" fill="#FFFFFF" />
      <circle cx="34" cy="154" r="2" fill="#F3E2A9" />
      <circle cx="52" cy="164" r="2.2" fill="#FAF6EE" />
      <circle cx="84" cy="54" r="2.5" fill="#FFFFFF" />
      <circle cx="94" cy="62" r="1.9" fill="#F3E2A9" />
    </svg>
  );
}

function BaseFloralSwag() {
  return (
    <svg
      viewBox="0 0 260 64"
      fill="none"
      className="pointer-events-none mx-auto -mt-6 h-14 w-56 sm:-mt-7 sm:h-16 sm:w-64"
      aria-hidden="true"
    >
      <path d="M30 34C72 48 188 48 230 34" stroke="#D4AF37" strokeOpacity="0.7" strokeWidth="1.2" />
      <path d="M76 38C60 28 56 18 72 16C84 22 84 30 76 38Z" fill="#173A2E" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="0.7" />
      <path d="M184 38C200 28 204 18 188 16C176 22 176 30 184 38Z" fill="#173A2E" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="0.7" />

      <g transform="translate(130, 34)">
        <circle cx="-26" cy="2" r="12" fill="#F7F2E7" stroke="#C5A059" strokeOpacity="0.45" strokeWidth="0.7" />
        <circle cx="26" cy="2" r="12" fill="#F7F2E7" stroke="#C5A059" strokeOpacity="0.45" strokeWidth="0.7" />
        <circle cx="0" cy="0" r="17" fill="#FFFFFF" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="0.8" />
        <path d="M-9 -2C-5 -11 5 -11 9 -2C5 6 -5 6 -9 -2Z" fill="#FAF3E1" stroke="#C5A059" strokeOpacity="0.55" strokeWidth="0.6" />
        <circle cx="0" cy="0" r="2.8" fill="#D4AF37" />
      </g>
      <circle cx="52" cy="36" r="2.2" fill="#F3E2A9" />
      <circle cx="208" cy="36" r="2.2" fill="#F3E2A9" />
    </svg>
  );
}

const THEATRE_CURTAIN_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EMERALD_VELVET_BG =
  'radial-gradient(circle at 50% 42%, #183D31 0%, #0C231B 62%, #05110D 100%)';
const PLEATED_FOLDS_OVERLAY =
  'repeating-linear-gradient(90deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.02) 18px, rgba(255,255,255,0.03) 34px, rgba(0,0,0,0.24) 54px)';

export function CoverGate({ isOpen, onOpen }: CoverGateProps) {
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

  if (unmounted) return null;

  return (
    <AnimatePresence onExitComplete={() => setUnmounted(true)}>
      {!isOpen && (
        <motion.div
          key="theatre-emerald-cover"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 3.45 } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#05110D]"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Cover"
        >
          {/* Left Pleated Velvet Theatre Curtain */}
          <motion.div
            initial={{ x: '0%' }}
            exit={{ x: '-103%' }}
            transition={{ duration: 3.4, ease: THEATRE_CURTAIN_EASE }}
            style={{
              willChange: 'transform',
              backgroundImage: `${PLEATED_FOLDS_OVERLAY}, ${EMERALD_VELVET_BG}`,
            }}
            className="absolute inset-y-0 left-0 w-1/2 overflow-hidden shadow-[14px_0_42px_rgba(0,0,0,0.65)]"
          >
            <div className="pointer-events-none absolute inset-y-3 left-3 right-0 border-y border-l border-[#D4AF37]/40 sm:inset-y-5 sm:left-5" />
            <CornerFloralCascade className="absolute -top-3 -left-3" />
            <CornerFloralCascade className="absolute -bottom-3 -left-3 -rotate-90" />
            {/* Warm Golden Inner-Edge Shadow */}
            <div className="pointer-events-none absolute inset-y-0 right-0 w-[3px] bg-gradient-to-b from-transparent via-[#D4AF37]/75 to-transparent shadow-[0_0_20px_rgba(212,175,55,0.6)]" />
          </motion.div>

          {/* Right Pleated Velvet Theatre Curtain */}
          <motion.div
            initial={{ x: '0%' }}
            exit={{ x: '103%' }}
            transition={{ duration: 3.4, ease: THEATRE_CURTAIN_EASE }}
            style={{
              willChange: 'transform',
              backgroundImage: `${PLEATED_FOLDS_OVERLAY}, ${EMERALD_VELVET_BG}`,
            }}
            className="absolute inset-y-0 right-0 w-1/2 overflow-hidden shadow-[-14px_0_42px_rgba(0,0,0,0.65)]"
          >
            <div className="pointer-events-none absolute inset-y-3 right-3 left-0 border-y border-r border-[#D4AF37]/40 sm:inset-y-5 sm:right-5" />
            <CornerFloralCascade className="absolute -top-3 -right-3 rotate-90" />
            <CornerFloralCascade className="absolute -right-3 -bottom-3 rotate-180" />
            {/* Warm Golden Inner-Edge Shadow */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-transparent via-[#D4AF37]/75 to-transparent shadow-[0_0_20px_rgba(212,175,55,0.6)]" />
          </motion.div>

          {/* Warm Golden Candlelight Glow Behind Center Arch */}
          <motion.div
            exit={{ opacity: 0, transition: { duration: 0.65 } }}
            aria-hidden="true"
            className="pointer-events-none absolute h-80 w-80 rounded-full sm:h-[28rem] sm:w-[28rem]"
            style={{
              background:
                'radial-gradient(circle, rgba(212,175,55,0.24) 0%, rgba(212,175,55,0.06) 52%, transparent 74%)',
            }}
          />

          {/* Center Grand Floral Arch & Typography */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.55, ease: 'easeOut' } }}
            transition={{ duration: 0.8, ease: THEATRE_CURTAIN_EASE }}
            style={{ willChange: 'transform, opacity' }}
            className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center px-6 text-center"
          >
            <p className="gold-text-shimmer-light text-[10px] font-semibold tracking-[0.34em] uppercase sm:text-xs">
              INNEIH SAWMNA · PLEASE JOIN US FOR THE
            </p>

            {/* Oversized Gold-Shimmer Calligraphic "Wedding" + Ornate Filigree Loop around "of" */}
            <div className="relative z-30 -mb-6 mt-1 flex flex-col items-center sm:-mb-7">
              <span
                style={{ fontFamily: '"Great Vibes", cursive' }}
                className="gold-text-shimmer-light px-3 text-6xl leading-none drop-shadow-[0_3px_12px_rgba(0,0,0,0.45)] sm:text-7xl"
              >
                Wedding
              </span>
              <span className="-mt-1.5 inline-flex items-center justify-center rounded-full border border-[#D4AF37]/85 bg-[#0C231B] px-4 py-0.5 font-serif text-sm italic text-[#F3E2A9] shadow-sm">
                of
              </span>
            </div>

            {/* Grand Gold-Bordered Frosted-Ivory Arch + Lush Flanking Flowers */}
            <div className="relative mt-1 flex w-64 items-center justify-center sm:w-72">
              <SideFloralGarland className="absolute -bottom-2 -left-12 z-20 sm:-left-16" />
              <SideFloralGarland flip className="absolute -right-12 -bottom-2 z-20 sm:-right-16" />

              <div
                className="relative z-10 flex aspect-[3/3.9] w-full flex-col items-center justify-center px-6 pt-10 pb-10 shadow-[0_24px_55px_rgba(0,0,0,0.45)]"
                style={{
                  borderRadius: '9999px 9999px 0 0',
                  backgroundColor: 'rgba(250, 246, 238, 0.96)',
                  border: '2px solid #D4AF37',
                }}
              >
                {/* Inner Hairline Gold Arch */}
                <div
                  className="pointer-events-none absolute inset-2"
                  style={{
                    borderRadius: '9999px 9999px 0 0',
                    border: '1px solid rgba(197, 160, 89, 0.45)',
                  }}
                />

                {/* Top Floral Crest Ornament */}
                <svg viewBox="0 0 80 18" fill="none" className="mb-3 h-4 w-16 text-[#C5A059]" aria-hidden="true">
                  <path d="M6 9H30 M50 9H74" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.6" />
                  <path d="M40 2C36 6 36 12 40 16C44 12 44 6 40 2Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="0.8" />
                </svg>

                {/* Regal Serif Couple Names (No Dates, Venue, or RSVP clutter) */}
                <h1 className="relative z-10 flex flex-col items-center font-serif text-[#0C231B]">
                  <span className="text-4xl font-semibold tracking-wide sm:text-5xl">Reuben</span>
                  <span className="my-1.5 text-5xl leading-none font-normal italic text-[#C5A059] sm:text-6xl">
                    &amp;
                  </span>
                  <span className="text-4xl font-semibold tracking-wide sm:text-5xl">Amuani</span>
                </h1>

                {/* Bottom Floral Crest Ornament */}
                <svg viewBox="0 0 80 18" fill="none" className="mt-3 h-4 w-16 text-[#C5A059]" aria-hidden="true">
                  <path d="M6 9H30 M50 9H74" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.6" />
                  <circle cx="40" cy="9" r="2.5" fill="currentColor" fillOpacity="0.7" />
                </svg>
              </div>
            </div>

            {/* Cascading Base Floral Swag */}
            <div className="relative z-20">
              <BaseFloralSwag />
            </div>

            {/* Elevated Ornate Gold-Trimmed "Open Invitation" Button */}
            <button
              type="button"
              onClick={onOpen}
              className="btn-gold-shimmer mt-5 inline-flex cursor-pointer items-center justify-center rounded-full border border-[#FFF4CC]/75 px-9 py-3.5 text-xs font-bold tracking-[0.24em] text-[#05110D] uppercase shadow-[0_12px_30px_rgba(0,0,0,0.4)] transition-transform duration-200 hover:scale-[1.04] active:scale-[0.97]"
            >
              Open Invitation
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
