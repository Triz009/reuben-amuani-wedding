import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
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
      className={`pointer-events-none h-20 w-20 sm:h-28 sm:w-28 text-[#D4AF37] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M6 114V24C6 14.0589 14.0589 6 24 6H114"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeOpacity="0.85"
      />
      <path
        d="M14 106V28C14 20.268 20.268 14 28 14H106"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.5"
      />
      <path
        d="M18 52C26 38 38 26 52 18C44 30 30 44 18 52Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path
        d="M28 74C30 56 42 38 66 28C54 44 42 58 28 74Z"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.75"
      />
      <path
        d="M74 28C56 30 38 42 28 66"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.55"
      />
      <circle cx="22" cy="22" r="2.5" fill="currentColor" fillOpacity="0.9" />
      <circle cx="42" cy="20" r="1.4" fill="currentColor" fillOpacity="0.65" />
      <circle cx="20" cy="42" r="1.4" fill="currentColor" fillOpacity="0.65" />
    </svg>
  );
}

const CURTAIN_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
          key="cover-gate"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 1.15 } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Cover"
        >
          {/* Left Velvet Curtain */}
          <motion.div
            initial={{ x: '0%' }}
            exit={{ x: '-102%' }}
            transition={{ duration: 1.1, ease: CURTAIN_EASE }}
            className="absolute inset-y-0 left-0 w-1/2 bg-[#0F241D] shadow-[inset_-20px_0_50px_rgba(0,0,0,0.45)]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 80% 45%, rgba(212,175,55,0.12), transparent 65%), linear-gradient(135deg, #0A1914 0%, #0F241D 55%, #142E25 100%)',
            }}
          >
            {/* Left double hairline & corners */}
            <div className="pointer-events-none absolute inset-3 sm:inset-5 border-y border-l border-[#D4AF37]/45" />
            <div className="pointer-events-none absolute inset-4 sm:inset-6 border-y border-l border-[#D4AF37]/20" />
            <CornerFiligree className="absolute top-3 left-3 sm:top-5 sm:left-5" />
            <CornerFiligree className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 -rotate-90" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-[#D4AF37]/40 to-transparent" />
          </motion.div>

          {/* Right Velvet Curtain */}
          <motion.div
            initial={{ x: '0%' }}
            exit={{ x: '102%' }}
            transition={{ duration: 1.1, ease: CURTAIN_EASE }}
            className="absolute inset-y-0 right-0 w-1/2 bg-[#0F241D] shadow-[inset_20px_0_50px_rgba(0,0,0,0.45)]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 45%, rgba(212,175,55,0.12), transparent 65%), linear-gradient(225deg, #0A1914 0%, #0F241D 55%, #142E25 100%)',
            }}
          >
            {/* Right double hairline & corners */}
            <div className="pointer-events-none absolute inset-3 sm:inset-5 border-y border-r border-[#D4AF37]/45" />
            <div className="pointer-events-none absolute inset-4 sm:inset-6 border-y border-r border-[#D4AF37]/20" />
            <CornerFiligree className="absolute top-3 right-3 sm:top-5 sm:right-5 rotate-90" />
            <CornerFiligree className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 rotate-180" />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-[#D4AF37]/40 to-transparent" />
          </motion.div>

          {/* Center Crest & Typography */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.45, ease: 'easeOut' } }}
            transition={{ duration: 0.85, ease: CURTAIN_EASE }}
            className="relative z-10 mx-auto flex max-w-md flex-col items-center px-8 text-center"
          >
            {/* Ornamental Crest with Intertwined Monogram */}
            <div className="relative mb-6 flex h-32 w-32 items-center justify-center sm:h-36 sm:w-36">
              <svg
                viewBox="0 0 140 140"
                className="absolute inset-0 h-full w-full text-[#D4AF37]"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="70" cy="70" r="64" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6" />
                <circle
                  cx="70"
                  cy="70"
                  r="58"
                  stroke="currentColor"
                  strokeWidth="0.75"
                  strokeDasharray="3 4"
                  strokeOpacity="0.55"
                />
                <path
                  d="M70 4L73 10L70 16L67 10L70 4Z M70 124L73 130L70 136L67 130L70 124Z M4 70L10 67L16 70L10 73L4 70Z M124 70L130 67L136 70L130 73L124 70Z"
                  fill="currentColor"
                  fillOpacity="0.85"
                />
              </svg>
              <span className="font-serif text-4xl italic tracking-wider text-[#F3E2A9] sm:text-5xl">
                {WEDDING_INFO.monogram}
              </span>
            </div>

            <p className="mb-3 text-[11px] font-medium tracking-[0.38em] text-[#D4AF37] uppercase sm:text-xs">
              {WEDDING_INFO.subtitle}
            </p>

            <h1 className="font-serif text-3xl leading-tight font-medium tracking-wide text-[#FAF7F2] sm:text-4xl">
              {WEDDING_INFO.groomFull}
              <span className="my-1.5 block font-serif text-2xl italic text-[#D4AF37] sm:text-3xl">&amp;</span>
              {WEDDING_INFO.brideFull}
            </h1>

            <div className="my-6 flex items-center gap-3 text-[#D4AF37]/80">
              <span className="h-px w-8 bg-[#D4AF37]/50" />
              <span className="font-serif text-base tracking-[0.28em] text-[#F3E2A9] sm:text-lg">
                {WEDDING_INFO.dateFormatted}
              </span>
              <span className="h-px w-8 bg-[#D4AF37]/50" />
            </div>

            <button
              type="button"
              onClick={onOpen}
              className="btn-gold-shimmer group relative mt-2 inline-flex cursor-pointer items-center gap-2.5 rounded-full px-8 py-3.5 text-xs font-semibold tracking-[0.22em] text-[#0F241D] uppercase shadow-[0_10px_35px_rgba(212,175,55,0.35)] transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              <Sparkles className="h-4 w-4 transition-transform duration-500 group-hover:rotate-12" />
              <span>Open Invitation</span>
            </button>

            <p className="mt-4 text-[11px] tracking-[0.14em] text-[#FAF7F2]/50">
              Tap to open with winter melodies
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
