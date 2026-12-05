import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CoverGateProps {
  isOpen: boolean;
  onOpen: () => void;
}

function CornerFloralSilhouette({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      className={`pointer-events-none h-40 w-40 text-white/20 sm:h-52 sm:w-52 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M150 18C124 38 112 66 116 92C142 78 158 50 150 18Z"
        fill="currentColor"
      />
      <path
        d="M172 58C142 64 122 82 114 108C142 106 164 88 172 58Z"
        fill="currentColor"
        fillOpacity="0.75"
      />
      <path
        d="M114 12C96 36 92 64 102 88C118 68 122 40 114 12Z"
        fill="currentColor"
        fillOpacity="0.65"
      />
      <circle cx="112" cy="96" r="14" fill="currentColor" fillOpacity="0.45" />
    </svg>
  );
}

function LilyCluster({ flip = false, className = '' }: { flip?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 130 220"
      fill="none"
      className={`pointer-events-none h-44 w-28 sm:h-56 sm:w-32 ${flip ? '-scale-x-100' : ''} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lilyPetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#ECECF2" />
          <stop offset="100%" stopColor="#CFD1DF" />
        </linearGradient>
        <linearGradient id="lilyStem" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C8CAD8" />
          <stop offset="100%" stopColor="#8E90A8" />
        </linearGradient>
      </defs>

      {/* Graceful Curved Botanical Stems */}
      <path d="M96 208C74 168 62 126 66 74" stroke="url(#lilyStem)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M84 176C54 156 36 130 34 98" stroke="url(#lilyStem)" strokeWidth="1.3" strokeLinecap="round" />

      {/* Buds */}
      <path d="M66 40C58 54 58 68 66 76C74 68 74 54 66 40Z" fill="url(#lilyPetal)" stroke="#B7B9CA" strokeWidth="0.7" />
      <path d="M32 76C25 88 26 100 34 106C42 98 41 86 32 76Z" fill="url(#lilyPetal)" stroke="#B7B9CA" strokeWidth="0.7" />

      {/* Upper Lily Blossom */}
      <g transform="translate(56, 98)">
        <path d="M0 0C-18 -20 -32 -12 -24 8C-16 14 -6 10 0 0Z" fill="url(#lilyPetal)" stroke="#B9BBCB" strokeWidth="0.7" />
        <path d="M0 0C-6 -28 14 -30 16 -8C12 2 6 4 0 0Z" fill="url(#lilyPetal)" stroke="#B9BBCB" strokeWidth="0.7" />
        <path d="M0 0C22 -14 34 4 16 16C8 14 2 8 0 0Z" fill="url(#lilyPetal)" stroke="#B9BBCB" strokeWidth="0.7" />
        <path d="M0 0C16 18 0 32 -12 18C-10 8 -5 4 0 0Z" fill="url(#lilyPetal)" stroke="#B9BBCB" strokeWidth="0.7" />
        <circle cx="0" cy="0" r="3" fill="#C5A059" fillOpacity="0.65" />
      </g>

      {/* Lower Lily Blossom */}
      <g transform="translate(76, 154) scale(1.08)">
        <path d="M0 0C-22 -16 -34 -2 -20 12C-10 14 -4 8 0 0Z" fill="url(#lilyPetal)" stroke="#B9BBCB" strokeWidth="0.7" />
        <path d="M0 0C-10 -28 12 -32 18 -10C14 0 6 4 0 0Z" fill="url(#lilyPetal)" stroke="#B9BBCB" strokeWidth="0.7" />
        <path d="M0 0C20 -12 32 8 14 18C6 16 2 8 0 0Z" fill="url(#lilyPetal)" stroke="#B9BBCB" strokeWidth="0.7" />
        <path d="M0 0C12 20 -6 30 -16 14C-12 6 -5 2 0 0Z" fill="url(#lilyPetal)" stroke="#B9BBCB" strokeWidth="0.7" />
        <circle cx="0" cy="0" r="3" fill="#C5A059" fillOpacity="0.65" />
      </g>
    </svg>
  );
}

const SPARKLES = [
  { top: '12%', left: '14%', size: 3 },
  { top: '18%', left: '84%', size: 2.5 },
  { top: '28%', left: '8%', size: 2 },
  { top: '34%', left: '90%', size: 3 },
  { top: '62%', left: '11%', size: 2.5 },
  { top: '74%', left: '88%', size: 2.5 },
  { top: '86%', left: '22%', size: 3 },
  { top: '88%', left: '76%', size: 2 },
];

const CURTAIN_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const LAVENDER_BG =
  'radial-gradient(circle at 8% 8%, rgba(138, 139, 164, 0.55), transparent 45%), radial-gradient(circle at 92% 92%, rgba(138, 139, 164, 0.55), transparent 45%), linear-gradient(165deg, #9FA0B8 0%, #B8B9CD 52%, #A3A4BC 100%)';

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
          key="lavender-arch-cover"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 2.45 } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#A3A4BC]"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Cover"
        >
          {/* Left Split Curtain Half */}
          <motion.div
            initial={{ x: '0%' }}
            exit={{ x: '-103%' }}
            transition={{ duration: 2.4, ease: CURTAIN_EASE }}
            style={{ willChange: 'transform', background: LAVENDER_BG }}
            className="absolute inset-y-0 left-0 w-1/2 overflow-hidden"
          >
            <CornerFloralSilhouette className="absolute -bottom-4 -left-4 rotate-180" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-white/40 to-transparent" />
          </motion.div>

          {/* Right Split Curtain Half */}
          <motion.div
            initial={{ x: '0%' }}
            exit={{ x: '103%' }}
            transition={{ duration: 2.4, ease: CURTAIN_EASE }}
            style={{ willChange: 'transform', background: LAVENDER_BG }}
            className="absolute inset-y-0 right-0 w-1/2 overflow-hidden"
          >
            <CornerFloralSilhouette className="absolute -top-4 -right-4" />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-white/40 to-transparent" />
          </motion.div>

          {/* Scattered White Sparkle Dots */}
          <motion.div
            exit={{ opacity: 0, transition: { duration: 0.45 } }}
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            {SPARKLES.map((s, idx) => (
              <span
                key={idx}
                style={{ top: s.top, left: s.left, width: s.size, height: s.size }}
                className="absolute rounded-full bg-white/80"
              />
            ))}
          </motion.div>

          {/* Center Composition */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.45, ease: 'easeOut' } }}
            transition={{ duration: 0.75, ease: CURTAIN_EASE }}
            style={{ willChange: 'transform, opacity' }}
            className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center px-6 text-center"
          >
            {/* Top Editorial Typography */}
            <p className="font-serif text-[11px] font-medium tracking-[0.34em] text-white uppercase sm:text-xs">
              PLEASE JOIN US FOR THE
            </p>

            {/* Large Flowing Calligraphic "wedding" + Thin White Oval Loop around "of" */}
            <div className="relative z-20 -mb-6 mt-0.5 flex flex-col items-center sm:-mb-7">
              <span
                style={{ fontFamily: '"Great Vibes", cursive' }}
                className="text-5xl leading-none text-white drop-shadow-[0_2px_10px_rgba(47,49,61,0.18)] sm:text-6xl"
              >
                wedding
              </span>
              <span className="-mt-1.5 inline-flex items-center justify-center rounded-[50%] border border-white/85 bg-[#A9AAC0]/65 px-3.5 py-0.5 font-serif text-sm italic text-white">
                of
              </span>
            </div>

            {/* Frosted-Ivory Arch + Offset Pinstripe Arch + Flanking White Lilies */}
            <div className="relative mt-1 flex w-64 items-center justify-center sm:w-72">
              {/* Offset Secondary Arch with Vertical White Pinstripes */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 left-4 h-full w-full"
                style={{
                  borderRadius: '9999px 9999px 0 0',
                  border: '1px solid rgba(255, 255, 255, 0.55)',
                  backgroundImage:
                    'repeating-linear-gradient(90deg, rgba(255,255,255,0.42) 0px, rgba(255,255,255,0.42) 1px, transparent 1px, transparent 7px)',
                }}
              />

              {/* Flanking White & Silver-Shaded Botanical Lilies */}
              <LilyCluster className="absolute -bottom-3 -left-11 z-20 sm:-left-14" />
              <LilyCluster flip className="absolute -right-11 -bottom-3 z-20 sm:-right-14" />

              {/* Main Frosted-Ivory Arch */}
              <div
                className="relative z-10 flex aspect-[3/4.1] w-full flex-col items-center justify-center px-6 pt-10 pb-8"
                style={{
                  borderRadius: '9999px 9999px 0 0',
                  backgroundColor: 'rgba(247, 246, 242, 0.92)',
                  border: '1.5px solid #C5A059',
                  boxShadow: '0 22px 48px rgba(47, 49, 61, 0.16)',
                }}
              >
                {/* Faint Floral Watermark Texture Inside Arch */}
                <svg
                  viewBox="0 0 120 140"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-2 mx-auto h-36 w-36 text-[#C5A059]/12"
                >
                  <path d="M60 128C42 104 38 78 60 44C82 78 78 104 60 128Z" fill="currentColor" />
                  <path d="M32 114C44 96 54 88 60 72C52 94 46 108 32 114Z" fill="currentColor" />
                  <path d="M88 114C76 96 66 88 60 72C68 94 74 108 88 114Z" fill="currentColor" />
                </svg>

                {/* Couple Names Only (No Dates, No Venue, No RSVP) */}
                <h1 className="relative z-10 flex flex-col items-center font-serif text-[#2F313D]">
                  <span className="text-4xl font-medium tracking-wide sm:text-5xl">Reuben</span>
                  <span className="my-1.5 text-5xl leading-none font-normal italic text-[#8A8BA4] sm:text-6xl">
                    &amp;
                  </span>
                  <span className="text-4xl font-medium tracking-wide sm:text-5xl">Amuani</span>
                </h1>
              </div>
            </div>

            {/* Clean Understated "Open Invitation" Pill Button */}
            <button
              type="button"
              onClick={onOpen}
              className="mt-8 inline-flex cursor-pointer items-center justify-center rounded-full border border-[#C5A059] bg-[#F7F6F2]/95 px-8 py-3 text-xs font-semibold tracking-[0.22em] text-[#2F313D] uppercase shadow-[0_10px_24px_rgba(47,49,61,0.14)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
            >
              Open Invitation
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
