import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WEDDING_INFO } from '../data/weddingData';

interface CoverGateProps {
  isOpen: boolean;
  onOpen: () => void;
}

function CornerFloral({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={`pointer-events-none h-11 w-11 text-[#D4AF37] sm:h-14 sm:w-14 ${className}`}
      aria-hidden="true"
    >
      <path d="M6 58V16C6 10.477 10.477 6 16 6H58" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.8" />
      <path
        d="M14 34C18 24 24 18 34 14C28 22 22 28 14 34Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <circle cx="14" cy="14" r="2" fill="currentColor" />
    </svg>
  );
}

const CURTAIN_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const VIGNETTE_GRADIENT =
  'linear-gradient(to bottom, rgba(10, 28, 22, 0.72), rgba(10, 28, 22, 0.55), rgba(10, 28, 22, 0.88))';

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
          key="editorial-portrait-cover"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 2.45 } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#0A1C16]"
          role="dialog"
          aria-modal="true"
          aria-label="Romantic Editorial Wedding Invitation Cover"
        >
          {/* Left Split Curtain Half with Seamless Full-Bleed Portrait Backdrop */}
          <motion.div
            initial={{ x: '0%' }}
            exit={{ x: '-103%' }}
            transition={{ duration: 2.4, ease: CURTAIN_EASE }}
            style={{ willChange: 'transform' }}
            className="absolute inset-y-0 left-0 w-1/2 overflow-hidden"
          >
            <img
              src="./couple-hero.jpg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none h-full w-[200%] max-w-none object-cover object-top"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{ backgroundImage: VIGNETTE_GRADIENT }}
            />
            <div className="pointer-events-none absolute inset-y-3 left-3 right-0 border-y border-l border-[#D4AF37]/45 sm:inset-y-5 sm:left-5" />
            <CornerFloral className="absolute top-3 left-3 sm:top-5 sm:left-5" />
            <CornerFloral className="absolute bottom-3 left-3 -rotate-90 sm:bottom-5 sm:left-5" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-[#D4AF37]/70 to-transparent" />
          </motion.div>

          {/* Right Split Curtain Half with Seamless Full-Bleed Portrait Backdrop */}
          <motion.div
            initial={{ x: '0%' }}
            exit={{ x: '103%' }}
            transition={{ duration: 2.4, ease: CURTAIN_EASE }}
            style={{ willChange: 'transform' }}
            className="absolute inset-y-0 right-0 w-1/2 overflow-hidden"
          >
            <img
              src="./couple-hero.jpg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none -ml-[100%] h-full w-[200%] max-w-none object-cover object-top"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{ backgroundImage: VIGNETTE_GRADIENT }}
            />
            <div className="pointer-events-none absolute inset-y-3 right-3 left-0 border-y border-r border-[#D4AF37]/45 sm:inset-y-5 sm:right-5" />
            <CornerFloral className="absolute top-3 right-3 rotate-90 sm:top-5 sm:right-5" />
            <CornerFloral className="absolute right-3 bottom-3 rotate-180 sm:right-5 sm:bottom-5" />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-[#D4AF37]/70 to-transparent" />
          </motion.div>

          {/* Center Editorial Couple-Portrait Arch & Typography */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.45, ease: 'easeOut' } }}
            transition={{ duration: 0.75, ease: CURTAIN_EASE }}
            style={{ willChange: 'transform, opacity' }}
            className="relative z-10 mx-auto flex max-w-md flex-col items-center px-6 text-center"
          >
            <p className="mb-4 text-[10px] font-semibold tracking-[0.34em] text-[#D4AF37] uppercase sm:text-xs">
              INNEIH SAWMNA · HOLY MATRIMONY
            </p>

            {/* Luminous Cathedral-Arched Portrait Card */}
            <div className="relative w-52 sm:w-64">
              <div className="rounded-t-full border border-[#D4AF37]/85 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.48)]">
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border border-[#D4AF37]/50 bg-[#0A1C16]">
                  <img
                    src="./couple-hero.jpg"
                    alt="Reuben Laldinthara & K. Lalmuanawmi"
                    className="h-full w-full object-cover object-top"
                  />
                  {/* Subtle bottom gradient for overlapping serif names */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(10, 28, 22, 0.85), transparent)',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Overlapping Graceful Champagne-Ivory & Gold Serif Names */}
            <h1 className="relative z-20 -mt-7 font-serif text-5xl leading-none font-semibold tracking-tight text-[#FAF6EE] drop-shadow-[0_4px_14px_rgba(0,0,0,0.65)] sm:-mt-9 sm:text-6xl">
              Reuben <span className="italic font-normal text-[#D4AF37]">&amp;</span> Amuani
            </h1>

            {/* Clean Gold Hairline Divider + Ceremony Info */}
            <div className="my-4 flex w-48 items-center justify-center gap-2">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]/80" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#D4AF37]" />
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]/80" />
            </div>

            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#F3E2A9] uppercase sm:text-xs">
              THAWHLEHNI · 22 DECEMBER 2026 · 01:00 PM
            </p>
            <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#FAF6EE]/80 sm:text-sm">
              {WEDDING_INFO.venueName}
            </p>

            {/* Champagne Gold & Emerald Pill CTA with Animated Gold Shimmer Border */}
            <div className="btn-gold-shimmer mt-6 rounded-full p-[1.5px] shadow-[0_12px_30px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]">
              <button
                type="button"
                onClick={onOpen}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0D261E] px-8 py-3 text-xs font-bold tracking-[0.22em] text-[#F3E2A9] uppercase transition-colors hover:bg-[#13352A]"
              >
                <span>Open Invitation</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
