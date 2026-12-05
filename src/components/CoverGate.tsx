import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CoverGateProps {
  isOpen: boolean;
  onOpen: () => void;
}

function ArtDecoCorner({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 72 72"
      fill="none"
      className={`pointer-events-none h-14 w-14 text-[#D4AF37] sm:h-20 sm:w-20 ${className}`}
      aria-hidden="true"
    >
      {/* Outer geometric Art-Deco frame */}
      <path d="M4 68V12H12V4H68" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />
      <path d="M12 68V20H20V12H68" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.4" />
      <path d="M4 28L28 4" stroke="currentColor" strokeWidth="0.65" strokeOpacity="0.45" />
      <polygon points="16,16 20,12 24,16 20,20" fill="currentColor" fillOpacity="0.55" />
    </svg>
  );
}

const CURTAIN_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EMERALD_OBSIDIAN_BG =
  'radial-gradient(circle at 50% 45%, #16382D 0%, #0A1D17 65%, #050F0C 100%)';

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
          key="monogram-cover"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 2.45 } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#050F0C]"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Cover"
        >
          {/* Left Split Velvet Curtain */}
          <motion.div
            initial={{ x: '0%' }}
            exit={{ x: '-103%' }}
            transition={{ duration: 2.4, ease: CURTAIN_EASE }}
            style={{
              willChange: 'transform',
              background:
                'radial-gradient(circle at 100% 45%, #16382D 0%, #0A1D17 65%, #050F0C 100%)',
            }}
            className="absolute inset-y-0 left-0 w-1/2 overflow-hidden"
          >
            <div
              className="pointer-events-none absolute inset-y-4 left-4 right-0 sm:inset-y-6 sm:left-6"
              style={{
                borderTop: '1px solid rgba(212, 175, 55, 0.35)',
                borderBottom: '1px solid rgba(212, 175, 55, 0.35)',
                borderLeft: '1px solid rgba(212, 175, 55, 0.35)',
              }}
            />
            <div
              className="pointer-events-none absolute inset-y-6 left-6 right-0 sm:inset-y-8 sm:left-8"
              style={{
                borderTop: '1px solid rgba(212, 175, 55, 0.2)',
                borderBottom: '1px solid rgba(212, 175, 55, 0.2)',
                borderLeft: '1px solid rgba(212, 175, 55, 0.2)',
              }}
            />
            <ArtDecoCorner className="absolute top-4 left-4 sm:top-6 sm:left-6" />
            <ArtDecoCorner className="absolute bottom-4 left-4 -rotate-90 sm:bottom-6 sm:left-6" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-[#D4AF37]/50 to-transparent" />
          </motion.div>

          {/* Right Split Velvet Curtain */}
          <motion.div
            initial={{ x: '0%' }}
            exit={{ x: '103%' }}
            transition={{ duration: 2.4, ease: CURTAIN_EASE }}
            style={{
              willChange: 'transform',
              background:
                'radial-gradient(circle at 0% 45%, #16382D 0%, #0A1D17 65%, #050F0C 100%)',
            }}
            className="absolute inset-y-0 right-0 w-1/2 overflow-hidden"
          >
            <div
              className="pointer-events-none absolute inset-y-4 right-4 left-0 sm:inset-y-6 sm:right-6"
              style={{
                borderTop: '1px solid rgba(212, 175, 55, 0.35)',
                borderBottom: '1px solid rgba(212, 175, 55, 0.35)',
                borderRight: '1px solid rgba(212, 175, 55, 0.35)',
              }}
            />
            <div
              className="pointer-events-none absolute inset-y-6 right-6 left-0 sm:inset-y-8 sm:right-8"
              style={{
                borderTop: '1px solid rgba(212, 175, 55, 0.2)',
                borderBottom: '1px solid rgba(212, 175, 55, 0.2)',
                borderRight: '1px solid rgba(212, 175, 55, 0.2)',
              }}
            />
            <ArtDecoCorner className="absolute top-4 right-4 rotate-90 sm:top-6 sm:right-6" />
            <ArtDecoCorner className="absolute right-4 bottom-4 rotate-180 sm:right-6 sm:bottom-6" />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-[#D4AF37]/50 to-transparent" />
          </motion.div>

          {/* Centerpiece: Sculptural Gold-Foil "R & A" Medallion & Minimalist Trigger */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.45, ease: 'easeOut' } }}
            transition={{ duration: 0.85, ease: CURTAIN_EASE }}
            style={{
              willChange: 'transform, opacity',
              background: EMERALD_OBSIDIAN_BG,
            }}
            className="relative z-10 flex flex-col items-center justify-center rounded-full px-6 py-8 text-center"
          >
            {/* Double-Ring Filigree Medallion with Fine Botanical Laurels */}
            <div className="relative flex h-64 w-64 items-center justify-center sm:h-76 sm:w-76">
              <svg
                viewBox="0 0 260 260"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full text-[#D4AF37]"
                aria-hidden="true"
              >
                {/* Outer & Inner Filigree Rings */}
                <circle cx="130" cy="130" r="120" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.65" />
                <circle
                  cx="130"
                  cy="130"
                  r="112"
                  stroke="currentColor"
                  strokeWidth="0.65"
                  strokeDasharray="2.5 4.5"
                  strokeOpacity="0.5"
                />
                <circle cx="130" cy="130" r="92" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.35" />

                {/* Cardinal Diamond Accents */}
                <polygon points="130,4 134,10 130,16 126,10" fill="currentColor" fillOpacity="0.85" />
                <polygon points="130,244 134,250 130,256 126,250" fill="currentColor" fillOpacity="0.85" />
                <polygon points="4,130 10,126 16,130 10,134" fill="currentColor" fillOpacity="0.85" />
                <polygon points="244,130 250,126 256,130 250,134" fill="currentColor" fillOpacity="0.85" />

                {/* Fine Botanical Laurel Leaves along Upper & Lower Arcs */}
                {[-50, -35, -20, 20, 35, 50].map((deg) => (
                  <g key={`top-${deg}`} transform={`rotate(${deg} 130 130)`}>
                    <path
                      d="M130 16C127 21 127 27 130 31C133 27 133 21 130 16Z"
                      fill="currentColor"
                      fillOpacity="0.35"
                      stroke="currentColor"
                      strokeWidth="0.7"
                    />
                  </g>
                ))}
                {[-50, -35, -20, 20, 35, 50].map((deg) => (
                  <g key={`bot-${deg}`} transform={`rotate(${180 + deg} 130 130)`}>
                    <path
                      d="M130 16C127 21 127 27 130 31C133 27 133 21 130 16Z"
                      fill="currentColor"
                      fillOpacity="0.35"
                      stroke="currentColor"
                      strokeWidth="0.7"
                    />
                  </g>
                ))}
              </svg>

              {/* Luminous Metallic Champagne-Gold "R & A" */}
              <h1
                className="relative z-10 select-none font-serif text-6xl font-semibold tracking-wider italic sm:text-7xl"
                style={{
                  backgroundImage:
                    'linear-gradient(135deg, #F5E6C4 0%, #D4AF37 38%, #AA8220 62%, #F3DFB1 85%, #D4AF37 100%)',
                  backgroundSize: '220% auto',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                  animation: 'gold-shimmer 7s ease-in-out infinite',
                }}
              >
                R &amp; A
              </h1>
            </div>

            {/* Understated Brushed-Gold Hairline Pill Button */}
            <button
              type="button"
              onClick={onOpen}
              className="mt-8 inline-flex cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/65 bg-transparent px-9 py-3 text-[11px] font-semibold tracking-[0.28em] text-[#F3DFB1] uppercase transition-all duration-300 hover:border-[#F5E6C4] hover:bg-[#D4AF37]/12 hover:scale-[1.03] active:scale-[0.97]"
            >
              Open Invitation
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
