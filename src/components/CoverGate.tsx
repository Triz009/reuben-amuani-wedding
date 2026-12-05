import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WEDDING_INFO } from '../data/weddingData';

interface CoverGateProps {
  isOpen: boolean;
  onOpen: () => void;
}

function CornerFiligree({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none h-20 w-20 text-[#D4AF37] sm:h-28 sm:w-28 ${className}`}
      aria-hidden="true"
    >
      <path d="M6 114V24C6 14.0589 14.0589 6 24 6H114" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.85" />
      <path d="M14 106V28C14 20.268 20.268 14 28 14H106" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.5" />
      <path
        d="M18 52C26 38 38 26 52 18C44 30 30 44 18 52Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <path d="M28 74C30 56 42 38 66 28C54 44 42 58 28 74Z" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.75" />
      <circle cx="22" cy="22" r="2.6" fill="currentColor" fillOpacity="0.9" />
      <circle cx="42" cy="20" r="1.5" fill="currentColor" fillOpacity="0.7" />
      <circle cx="20" cy="42" r="1.5" fill="currentColor" fillOpacity="0.7" />
    </svg>
  );
}

function WaxSealMedallion({ isParting }: { isParting: boolean }) {
  return (
    <motion.div
      animate={
        isParting
          ? { scale: [1, 1.16, 0.92], opacity: [1, 1, 0], filter: ['brightness(1)', 'brightness(1.4)', 'brightness(1)'] }
          : { scale: [1, 1.025, 1] }
      }
      transition={
        isParting
          ? { duration: 0.5, ease: 'easeInOut' }
          : { repeat: Infinity, duration: 4, ease: 'easeInOut' }
      }
      className="relative flex items-center justify-center"
    >
      {/* Left & Right Horizontal Satin-Gold Ribbon Lines */}
      <div className="pointer-events-none absolute right-[calc(100%+12px)] hidden h-[2px] w-24 bg-gradient-to-l from-[#D4AF37] via-[#F3E2A9]/70 to-transparent sm:block" />
      <div className="pointer-events-none absolute left-[calc(100%+12px)] hidden h-[2px] w-24 bg-gradient-to-r from-[#D4AF37] via-[#F3E2A9]/70 to-transparent sm:block" />

      {/* Outer Botanical Olive Wreath & 3D Metallic Gold + Pearl Wax Seal */}
      <div className="relative flex h-36 w-36 items-center justify-center sm:h-40 sm:w-40">
        <svg viewBox="0 0 180 180" fill="none" className="absolute inset-0 h-full w-full text-[#D4AF37]" aria-hidden="true">
          <defs>
            <radialGradient id="waxGold" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFF4CC" />
              <stop offset="35%" stopColor="#E3C15A" />
              <stop offset="75%" stopColor="#B88E34" />
              <stop offset="100%" stopColor="#7C5A16" />
            </radialGradient>
            <radialGradient id="pearlRim" cx="50%" cy="50%" r="50%">
              <stop offset="65%" stopColor="#FAF7F2" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.95" />
            </radialGradient>
          </defs>

          {/* Botanical Winter Olive Wreath */}
          <circle cx="90" cy="90" r="82" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.5" strokeDasharray="3 5" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 90 90)`}>
              <path
                d="M90 10C86 15 86 21 90 25C94 21 94 15 90 10Z"
                fill="currentColor"
                fillOpacity="0.45"
                stroke="currentColor"
                strokeWidth="0.7"
              />
            </g>
          ))}

          {/* Pearl Ring & 3D Metallic Gold Wax Seal */}
          <circle cx="90" cy="90" r="58" fill="url(#pearlRim)" />
          <circle cx="90" cy="90" r="53" fill="url(#waxGold)" stroke="#6A4A0F" strokeWidth="1.5" />
          <circle cx="90" cy="90" r="46" stroke="#FFF6D6" strokeOpacity="0.65" strokeWidth="0.9" />
          <circle cx="90" cy="90" r="42" stroke="#6A4A0F" strokeOpacity="0.35" strokeWidth="0.8" strokeDasharray="2 3" />
        </svg>

        <span className="relative z-10 font-serif text-4xl italic font-semibold tracking-wider text-[#0F241D] drop-shadow-[0_1px_1px_rgba(255,248,220,0.85)] sm:text-5xl">
          {WEDDING_INFO.monogram}
        </span>
      </div>
    </motion.div>
  );
}

const STARDUST = [
  { top: '14%', left: '18%', delay: 0, dur: 4.2, size: 3 },
  { top: '22%', left: '78%', delay: 1.1, dur: 5.0, size: 2.5 },
  { top: '38%', left: '12%', delay: 0.7, dur: 4.6, size: 2 },
  { top: '35%', left: '86%', delay: 1.8, dur: 3.9, size: 3 },
  { top: '66%', left: '16%', delay: 0.4, dur: 4.8, size: 2.5 },
  { top: '72%', left: '82%', delay: 1.4, dur: 4.4, size: 3 },
  { top: '82%', left: '28%', delay: 2.1, dur: 5.2, size: 2 },
  { top: '80%', left: '70%', delay: 0.9, dur: 4.1, size: 2.5 },
];

const CURTAIN_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function CoverGate({ isOpen, onOpen }: CoverGateProps) {
  const [unmounted, setUnmounted] = useState(false);
  const [isPartingSeal, setIsPartingSeal] = useState(false);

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
    if (isPartingSeal || isOpen) return;
    setIsPartingSeal(true);
    // 0.5s wax seal pulse & part, then trigger 2.4s curtains
    window.setTimeout(() => {
      onOpen();
    }, 500);
  };

  if (unmounted) return null;

  const curtainBg =
    'radial-gradient(circle at 50% 42%, rgba(212,175,55,0.16), transparent 62%), linear-gradient(160deg, #071712 0%, #0F241D 52%, #122D24 100%)';

  const damaskOverlay = `url("data:image/svg+xml,%3Csvg width='64' height='64' viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cpath d='M32 4L60 32L32 60L4 32Z' stroke='%23D4AF37' stroke-opacity='0.06' stroke-width='0.8'/%3E%3Ccircle cx='32' cy='32' r='5' stroke='%23D4AF37' stroke-opacity='0.06' stroke-width='0.7'/%3E%3C/g%3E%3C/svg%3E")`;

  return (
    <AnimatePresence onExitComplete={() => setUnmounted(true)}>
      {!isOpen && (
        <motion.div
          key="cover-gate"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 2.45 } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Cover"
        >
          {/* Left Velvet Curtain */}
          <motion.div
            initial={{ x: '0%' }}
            exit={{ x: '-103%' }}
            transition={{ duration: 2.4, ease: CURTAIN_EASE }}
            className="absolute inset-y-0 left-0 w-1/2 shadow-[16px_0_48px_rgba(0,0,0,0.65),inset_-24px_0_60px_rgba(0,0,0,0.5)]"
            style={{ backgroundImage: `${damaskOverlay}, ${curtainBg}` }}
          >
            <div className="pointer-events-none absolute inset-3 border-y border-l border-[#D4AF37]/50 sm:inset-5" />
            <div className="pointer-events-none absolute inset-4 border-y border-l border-[#D4AF37]/25 sm:inset-6" />
            <CornerFiligree className="absolute top-3 left-3 sm:top-5 sm:left-5" />
            <CornerFiligree className="absolute bottom-3 left-3 -rotate-90 sm:bottom-5 sm:left-5" />
            {/* Realistic Golden Inner-Edge Shadow */}
            <div className="pointer-events-none absolute inset-y-0 right-0 w-[3px] bg-gradient-to-b from-transparent via-[#D4AF37]/75 to-transparent shadow-[0_0_18px_rgba(212,175,55,0.65)]" />
          </motion.div>

          {/* Right Velvet Curtain */}
          <motion.div
            initial={{ x: '0%' }}
            exit={{ x: '103%' }}
            transition={{ duration: 2.4, ease: CURTAIN_EASE }}
            className="absolute inset-y-0 right-0 w-1/2 shadow-[-16px_0_48px_rgba(0,0,0,0.65),inset_24px_0_60px_rgba(0,0,0,0.5)]"
            style={{ backgroundImage: `${damaskOverlay}, ${curtainBg}` }}
          >
            <div className="pointer-events-none absolute inset-3 border-y border-r border-[#D4AF37]/50 sm:inset-5" />
            <div className="pointer-events-none absolute inset-4 border-y border-r border-[#D4AF37]/25 sm:inset-6" />
            <CornerFiligree className="absolute top-3 right-3 rotate-90 sm:top-5 sm:right-5" />
            <CornerFiligree className="absolute right-3 bottom-3 rotate-180 sm:right-5 sm:bottom-5" />
            {/* Realistic Golden Inner-Edge Shadow */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-transparent via-[#D4AF37]/75 to-transparent shadow-[0_0_18px_rgba(212,175,55,0.65)]" />
          </motion.div>

          {/* Double Gold Cathedral Arch Framing & Ambient Candlelight Halo */}
          <motion.div
            exit={{ opacity: 0, transition: { duration: 0.55 } }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center p-5 sm:p-8"
          >
            <div
              className="h-80 w-80 rounded-full opacity-75 blur-3xl sm:h-[26rem] sm:w-[26rem]"
              style={{
                background: 'radial-gradient(circle, rgba(212,175,55,0.28) 0%, transparent 70%)',
              }}
            />
            <svg
              viewBox="0 0 420 680"
              fill="none"
              preserveAspectRatio="none"
              className="absolute inset-5 h-[calc(100%-2.5rem)] w-[calc(100%-2.5rem)] text-[#D4AF37] sm:inset-8 sm:h-[calc(100%-4rem)] sm:w-[calc(100%-4rem)]"
              aria-hidden="true"
            >
              <path
                d="M12 668V210C12 96 100 16 210 16C320 16 408 96 408 210V668"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeOpacity="0.45"
              />
              <path
                d="M22 668V214C22 106 106 28 210 28C314 28 398 106 398 214V668"
                stroke="currentColor"
                strokeWidth="0.7"
                strokeDasharray="4 5"
                strokeOpacity="0.35"
              />
            </svg>

            {/* Floating Golden Stardust Particles */}
            {STARDUST.map((dot, idx) => (
              <motion.span
                key={idx}
                style={{ top: dot.top, left: dot.left, width: dot.size, height: dot.size }}
                animate={{ opacity: [0.2, 0.95, 0.2], scale: [0.8, 1.35, 0.8], y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: dot.dur, delay: dot.delay, ease: 'easeInOut' }}
                className="absolute rounded-full bg-[#F3E2A9] shadow-[0_0_8px_rgba(212,175,55,0.9)]"
              />
            ))}
          </motion.div>

          {/* Center Wax Seal & Royal Typography */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.45, ease: 'easeOut' } }}
            transition={{ duration: 0.85, ease: CURTAIN_EASE }}
            className="relative z-10 mx-auto flex max-w-md flex-col items-center px-6 text-center"
          >
            <WaxSealMedallion isParting={isPartingSeal} />

            <p className="mt-6 text-[10px] font-semibold tracking-[0.36em] text-[#D4AF37] uppercase sm:text-xs">
              INNEIH SAWMNA · HOLY MATRIMONY
            </p>

            <h1 className="gold-text-shimmer-light mt-3 font-serif text-4xl leading-tight font-semibold tracking-wide sm:text-5xl">
              Reuben <span className="italic font-normal">&amp;</span> Amuani
            </h1>

            <p className="mt-2 font-serif text-sm tracking-wider text-[#FAF7F2]/80 sm:text-base">
              {WEDDING_INFO.groomFull} &amp; {WEDDING_INFO.brideFull}
            </p>

            <div className="my-5 flex items-center gap-3 text-[#D4AF37]/80">
              <span className="h-px w-8 bg-[#D4AF37]/50" />
              <span className="font-serif text-sm tracking-[0.22em] text-[#F3E2A9] uppercase sm:text-base">
                Thawhlehni · 22 December 2026
              </span>
              <span className="h-px w-8 bg-[#D4AF37]/50" />
            </div>

            <motion.button
              type="button"
              onClick={handleOpenClick}
              animate={{
                boxShadow: [
                  '0 0 20px rgba(212,175,55,0.35)',
                  '0 0 38px rgba(243,226,169,0.65)',
                  '0 0 20px rgba(212,175,55,0.35)',
                ],
              }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="btn-gold-shimmer mt-1 inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#FFF4CC]/60 px-8 py-3.5 text-xs font-bold tracking-[0.22em] text-[#071712] uppercase transition-transform duration-300 hover:scale-[1.04] active:scale-[0.97]"
            >
              <span>✦ Open Invitation ✦</span>
            </motion.button>

            <p className="mt-4 text-[11px] tracking-[0.14em] text-[#FAF7F2]/55">
              Tap to break the seal &amp; play Canon in D
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
