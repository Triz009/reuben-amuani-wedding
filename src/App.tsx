import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUp,
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  Crown,
  Download,
  Heart,
  MapPin,
  Maximize2,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CoverGate } from './components/CoverGate';
import { MusicPlayer } from './components/MusicPlayer';
import { PhotoOrderList } from './components/PhotoOrderList';
import { ProgrammeTabs } from './components/ProgrammeTabs';
import { SnowCanvas } from './components/SnowCanvas';
import { WEDDING_INFO } from './data/weddingData';

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

interface BlessingParticle {
  id: number;
  x: number;
  drift: number;
  delay: number;
  duration: number;
  kind: 'heart' | 'petal' | 'spark';
}

function getCountdown(): CountdownState {
  const target = new Date(WEDDING_INFO.ceremonyTargetIso).getTime();
  const now = Date.now();
  const diff = target - now;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}

function downloadWeddingIcs() {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Reuben and Amuani//Inneih Sawmna//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:reuben-amuani-20261222@inneihsawmna.local',
    'DTSTAMP:20261205T000000Z',
    'DTSTART:20261222T073000Z',
    'DTEND:20261222T110000Z',
    'SUMMARY:Reuben & Amuani — Inneihna (Wedding Ceremony)',
    'DESCRIPTION:Inneih Sawmna: Reuben Laldinthara & K. Lalmuanawmi. Inneih Programme at 1:00 PM (Centenary Hall) followed by Mo Lawi & Lawm Programme at 3:30 PM (Pu H. Thanghnuna In).',
    'LOCATION:Armed Veng South Presbyterian Kohhran Centenary Hall, Aizawl, Mizoram',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Reuben-Amuani-Wedding-22Dec2026.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

interface FlipCardProps {
  frontValue: string;
  frontLabel: string;
  backTitle: string;
  backSubtitle: string;
}

function KineticFlipCard({ frontValue, frontLabel, backTitle, backSubtitle }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const handleToggle = () => {
    setFlipped((prev) => !prev);
    setBurstKey((k) => k + 1);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      aria-label={`${frontValue} ${frontLabel} — ${backTitle}`}
      className="perspective-1000 group relative h-28 w-24 cursor-pointer focus:outline-none sm:h-36 sm:w-32"
    >
      {/* Sparkle Burst on Tap */}
      <AnimatePresence>
        {burstKey > 0 && (
          <motion.span
            key={burstKey}
            initial={{ scale: 0.4, opacity: 0.9 }}
            animate={{ scale: 1.55, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-2xl border-2 border-[#D4AF37]"
          />
        )}
      </AnimatePresence>

      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="preserve-3d relative h-full w-full"
      >
        {/* Front Face */}
        <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#C5A059]/75 bg-gradient-to-b from-[#FFFDF9] via-[#FAF3E1] to-[#EFE1C0] p-3 shadow-[0_14px_30px_rgba(28,27,24,0.1),inset_0_1px_0_rgba(255,255,255,0.9)]">
          <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#C5A059]/35" />
          <span className="font-serif text-3xl font-bold tracking-tight text-[#0F241D] sm:text-4xl">
            {frontValue}
          </span>
          <span className="mt-1 text-[10px] font-bold tracking-[0.26em] text-[#9C762C] uppercase">
            {frontLabel}
          </span>
        </div>

        {/* Back Face */}
        <div
          style={{ transform: 'rotateY(180deg)' }}
          className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#D4AF37] bg-gradient-to-b from-[#163329] to-[#0A1813] p-3 text-center shadow-[0_14px_32px_rgba(15,36,29,0.3)]"
        >
          <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#D4AF37]/40" />
          <span className="font-serif text-base italic text-[#F3E2A9] sm:text-lg">{backTitle}</span>
          <span className="mt-1 text-[10px] tracking-[0.18em] text-[#FAF7F2]/75 uppercase">
            {backSubtitle}
          </span>
        </div>
      </motion.div>
    </button>
  );
}

function CoupleFallbackPortrait() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#132C24] via-[#0F241D] to-[#0A1914] p-6 text-center">
      <p className="font-serif text-4xl italic tracking-wider text-[#F3E2A9]">
        {WEDDING_INFO.monogram}
      </p>
      <p className="mt-2 text-[10px] tracking-[0.3em] text-[#D4AF37]/80 uppercase">
        22 December 2026
      </p>
    </div>
  );
}

function CardCornerOrnament({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={`pointer-events-none h-10 w-10 text-[#C5A059] ${className}`}
      aria-hidden="true"
    >
      <path d="M4 60V14C4 8.477 8.477 4 14 4H60" stroke="currentColor" strokeWidth="1.25" />
      <path d="M10 54V16C10 12.686 12.686 10 16 10H54" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.6" />
      <circle cx="14" cy="14" r="2.2" fill="currentColor" />
    </svg>
  );
}

function BotanicalDivider({ light = false }: { light?: boolean }) {
  return (
    <svg
      viewBox="0 0 260 28"
      fill="none"
      className={`mx-auto h-7 w-56 ${light ? 'text-[#D4AF37]' : 'text-[#C5A059]'}`}
      aria-hidden="true"
    >
      <path d="M12 14H106" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.55" />
      <path d="M154 14H248" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.55" />
      <path
        d="M130 4C125 9 122 14 130 24C138 14 135 9 130 4Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.2"
      />
      <path d="M116 14C120 10 124 10 128 14C124 18 120 18 116 14Z" stroke="currentColor" strokeWidth="0.9" />
      <path d="M144 14C140 10 136 10 132 14C136 18 140 18 144 14Z" stroke="currentColor" strokeWidth="0.9" />
    </svg>
  );
}

function PrintedCardArtwork() {
  return (
    <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-[#D4AF37]/75 bg-gradient-to-b from-[#FFFDF9] via-[#FAF5EA] to-[#F3EAD8] p-6 text-center shadow-[0_22px_55px_rgba(0,0,0,0.35)] sm:p-8">
      <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#C5A059]/40" />
      <CardCornerOrnament className="absolute top-3 left-3" />
      <CardCornerOrnament className="absolute top-3 right-3 rotate-90" />
      <CardCornerOrnament className="absolute bottom-3 left-3 -rotate-90" />
      <CardCornerOrnament className="absolute right-3 bottom-3 rotate-180" />

      <div className="relative z-10 py-3">
        <p className="text-[10px] font-semibold tracking-[0.32em] text-[#C5A059] uppercase">
          {WEDDING_INFO.kicker}
        </p>
        <div className="my-4 inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF37]/70 bg-[#0F241D] font-serif text-xl italic text-[#F3E2A9]">
          {WEDDING_INFO.monogram}
        </div>
        <h3 className="font-serif text-2xl font-medium text-[#1C1B18] sm:text-3xl">
          {WEDDING_INFO.groomFull}
          <span className="my-1 block font-serif text-xl italic text-[#C5A059]">&amp;</span>
          {WEDDING_INFO.brideFull}
        </h3>
        <div className="mx-auto my-4 h-px w-20 bg-[#C5A059]/50" />
        <p className="text-xs font-semibold tracking-wide text-[#0F241D]">
          {WEDDING_INFO.dateLong}
        </p>
        <p className="mt-1.5 text-xs text-[#5C5549]">
          {WEDDING_INFO.venueName}, {WEDDING_INFO.venueCity}
        </p>
        <div className="mt-5 rounded-xl border border-[#C5A059]/25 bg-white/70 px-4 py-3 text-[11px] leading-relaxed text-[#5C5549]">
          <p className="font-semibold tracking-wider text-[#1C1B18] uppercase">
            {WEDDING_INFO.gratitudeHeading}
          </p>
          <p className="mt-1 italic">&ldquo;{WEDDING_INFO.gratitudeBody}&rdquo;</p>
          <p className="mt-1.5 font-semibold text-[#0F241D]">
            {WEDDING_INFO.gratitudeSignature}
          </p>
        </div>
      </div>
    </div>
  );
}

const NAV_LINKS = [
  { href: '#sawmna', label: 'Sawmna' },
  { href: '#moments', label: 'Moments' },
  { href: '#programme', label: 'Programme' },
  { href: '#thlalak-order', label: 'Thlalak Order' },
  { href: '#card', label: 'Card' },
];

const MOMENTS_GALLERY = [
  {
    src: './couple-hero.jpg',
    alt: 'Reuben & Amuani holding hands with winter bouquet',
    caption: 'Together Forever',
    style: 'arch' as const,
    offsetClass: '',
  },
  {
    src: './couple-2.jpg',
    alt: 'Reuben & Amuani sharing a candid smile',
    caption: 'Joyful Hearts',
    style: 'museum' as const,
    offsetClass: 'sm:mt-10',
  },
  {
    src: './couple-3.jpg',
    alt: 'Reuben & Amuani seated portrait',
    caption: 'Grace & Warmth',
    style: 'museum' as const,
    offsetClass: '',
  },
  {
    src: './couple-4.jpg',
    alt: 'Reuben & Amuani winter portrait with tulips',
    caption: '22 · 12 · 2026',
    style: 'arch' as const,
    offsetClass: 'sm:mt-10',
  },
];

const BLESSINGS_STORAGE_KEY = 'ra-wedding-blessings-count';

export function App() {
  const [isGateOpen, setIsGateOpen] = useState(false);
  const [snowPaused, setSnowPaused] = useState(false);
  const [coupleImgFailed, setCoupleImgFailed] = useState(false);
  const [countdown, setCountdown] = useState<CountdownState>(getCountdown);
  const [cardModalOpen, setCardModalOpen] = useState(false);
  const [cardZoom, setCardZoom] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const [blessingsCount, setBlessingsCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(BLESSINGS_STORAGE_KEY);
      if (saved) {
        const num = Number(saved);
        if (!Number.isNaN(num) && num >= 0) return num;
      }
    } catch {
      // ignore
    }
    return 24;
  });
  const [blessingParticles, setBlessingParticles] = useState<BlessingParticle[]>([]);
  const [blessingToast, setBlessingToast] = useState(false);

  const momentsRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: momentsScroll } = useScroll({
    target: momentsRef,
    offset: ['start end', 'end start'],
  });
  const parallaxOdd = useTransform(momentsScroll, [0, 1], [18, -18]);
  const parallaxEven = useTransform(momentsScroll, [0, 1], [-12, 22]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleOpenInvitation = () => {
    setIsGateOpen(true);
  };

  const triggerBlessingBurst = () => {
    const nextCount = blessingsCount + 1;
    setBlessingsCount(nextCount);
    try {
      localStorage.setItem(BLESSINGS_STORAGE_KEY, String(nextCount));
    } catch {
      // ignore
    }

    const baseId = Date.now();
    const kinds: BlessingParticle['kind'][] = ['heart', 'petal', 'spark'];
    const burst: BlessingParticle[] = Array.from({ length: 24 }, (_, idx) => ({
      id: baseId + idx,
      x: 8 + Math.random() * 84,
      drift: (Math.random() - 0.5) * 90,
      delay: Math.random() * 0.45,
      duration: 2.1 + Math.random() * 1.1,
      kind: kinds[idx % kinds.length],
    }));

    setBlessingParticles((prev) => [...prev.slice(-30), ...burst]);
    setBlessingToast(true);

    window.setTimeout(() => {
      setBlessingParticles((prev) => prev.filter((p) => p.id < baseId));
    }, 3400);

    window.setTimeout(() => {
      setBlessingToast(false);
    }, 2800);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#F8F4EC] text-[#1C1B18]">
      {/* Continuous GPU-Accelerated 14-34px Hexagonal Crystalline Snowfall */}
      <SnowCanvas paused={snowPaused} variant={isGateOpen ? 'ivory' : 'emerald'} />

      {/* Full-Screen Royal Cathedral Arch & Wax-Seal Cover Gate */}
      <CoverGate isOpen={isGateOpen} onOpen={handleOpenInvitation} />

      {/* Floating Top-Right Canon in D Music & Snow Controls */}
      <MusicPlayer
        visible={isGateOpen}
        shouldAutoPlay={isGateOpen}
        snowPaused={snowPaused}
        onToggleSnow={() => setSnowPaused((p) => !p)}
      />

      {/* Celebratory Blessing Shower Overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
        <AnimatePresence>
          {blessingParticles.map((p) => (
            <motion.span
              key={p.id}
              initial={{ y: '100vh', x: `${p.x}vw`, opacity: 0, scale: 0.6, rotate: 0 }}
              animate={{
                y: '-12vh',
                x: `calc(${p.x}vw + ${p.drift}px)`,
                opacity: [0, 1, 1, 0],
                scale: [0.7, 1.2, 1],
                rotate: p.drift * 2,
              }}
              transition={{ duration: p.duration, delay: p.delay, ease: 'easeOut' }}
              className="absolute text-lg drop-shadow-[0_2px_6px_rgba(212,175,55,0.6)] sm:text-2xl"
            >
              {p.kind === 'heart' ? (
                <span className="text-[#D4AF37]">♥</span>
              ) : p.kind === 'petal' ? (
                <span className="text-[#F3E2A9]">✿</span>
              ) : (
                <span className="text-[#D4AF37]">✦</span>
              )}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>

      {/* Celebratory Blessing Toast */}
      <AnimatePresence>
        {blessingToast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.95 }}
            className="fixed top-18 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#D4AF37]/75 bg-[#0F241D]/95 px-5 py-2 text-xs font-medium tracking-wide text-[#F3E2A9] shadow-[0_12px_32px_rgba(0,0,0,0.35)] backdrop-blur-md"
          >
            ✨ Duhthu Samna · Thank you for blessing Reuben &amp; Amuani! ({blessingsCount})
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Glassmorphic Navigation Pill Dock */}
      {isGateOpen && (
        <motion.nav
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Primary navigation"
          className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2"
        >
          <div className="flex items-center gap-0.5 rounded-full border border-[#D4AF37]/50 bg-[#0F241D]/90 px-2 py-1.5 shadow-[0_12px_34px_rgba(9,23,18,0.38)] backdrop-blur-md sm:gap-1.5 sm:px-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-semibold tracking-wide text-[#FAF7F2] transition-colors hover:bg-[#D4AF37] hover:text-[#0F241D] sm:px-3.5 sm:text-xs"
              >
                {link.label}
              </a>
            ))}
          </div>
        </motion.nav>
      )}

      <main>
        {/* SECTION 1 (CHAMPAGNE SILK + GOLD FOIL): GRAND HERO ARCH + 3D FLIP CARDS + COUNTDOWN */}
        <section
          id="sawmna"
          className="champagne-silk-section relative scroll-mt-8 overflow-hidden px-4 pt-18 pb-16 sm:px-6 sm:pt-24 sm:pb-22"
        >
          {/* Floating Golden Light Rays */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-[34rem] w-[42rem] -translate-x-1/2 opacity-55"
            style={{
              background:
                'conic-gradient(from 180deg at 50% 25%, transparent 0deg, rgba(212,175,55,0.12) 25deg, transparent 55deg, rgba(243,226,169,0.16) 90deg, transparent 130deg)',
            }}
          />

          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isGateOpen ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.55, duration: 0.8 }}
              className="mb-4"
            >
              <BotanicalDivider />
            </motion.div>

            {/* Ornamental Blessing Ribbon */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={isGateOpen ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#C5A059]/50 bg-white/80 px-4 py-1.5 shadow-xs backdrop-blur-sm"
            >
              <Sparkles className="h-3 w-3 text-[#C5A059]" />
              <span className="text-[10px] font-semibold tracking-[0.22em] text-[#0F241D] uppercase sm:text-[11px]">
                Two hearts, one journey · By the Grace of God
              </span>
              <Sparkles className="h-3 w-3 text-[#C5A059]" />
            </motion.div>

            {/* Oversized Metallic Gold-Gradient Display Title */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={isGateOpen ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.85, duration: 0.9 }}
              className="gold-text-shimmer mt-5 pb-1 font-serif text-5xl leading-[1.02] font-semibold tracking-tight sm:text-7xl"
            >
              Reuben <span className="italic font-normal">&amp;</span> Amuani
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isGateOpen ? { opacity: 1 } : {}}
              transition={{ delay: 1.0, duration: 0.8 }}
              className="mt-2 font-serif text-lg tracking-wide text-[#5C5549] sm:text-2xl"
            >
              {WEDDING_INFO.groomFull} &amp; {WEDDING_INFO.brideFull}
            </motion.p>

            {/* Arched Portrait Frame with Double-Ring Astrolabe & Botanical Halo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={isGateOpen ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 1.1, duration: 0.95 }}
              className="relative mx-auto mt-10 flex w-72 items-center justify-center sm:w-84"
            >
              {/* Outer Clockwise Astrolabe Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 54, ease: 'linear' }}
                aria-hidden="true"
                className="pointer-events-none absolute -top-7 h-84 w-84 text-[#C5A059]/45 sm:h-96 sm:w-96"
              >
                <svg viewBox="0 0 340 340" fill="none" className="h-full w-full">
                  <circle cx="170" cy="170" r="162" stroke="currentColor" strokeWidth="1" strokeDasharray="5 7" />
                  <path
                    d="M170 2L174 11L170 20L166 11L170 2Z M170 320L174 329L170 338L166 329L170 320Z M2 170L11 166L20 170L11 174L2 170Z M320 170L329 166L338 170L329 174L320 170Z"
                    fill="currentColor"
                  />
                </svg>
              </motion.div>

              {/* Inner Counter-Clockwise Botanical Halo */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 h-76 w-76 text-[#D4AF37]/40 sm:h-88 sm:w-88"
              >
                <svg viewBox="0 0 300 300" fill="none" className="h-full w-full">
                  <circle cx="150" cy="150" r="142" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 5" />
                  <circle cx="150" cy="8" r="2.5" fill="currentColor" />
                  <circle cx="150" cy="292" r="2.5" fill="currentColor" />
                  <circle cx="8" cy="150" r="2.5" fill="currentColor" />
                  <circle cx="292" cy="150" r="2.5" fill="currentColor" />
                </svg>
              </motion.div>

              <div className="relative z-10 w-64 rounded-t-full border-2 border-[#D4AF37]/80 bg-white/75 p-2 shadow-[0_26px_65px_rgba(15,36,29,0.2)] backdrop-blur-xs sm:w-72">
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border border-[#C5A059]/50 bg-[#0F241D]">
                  {!coupleImgFailed ? (
                    <img
                      src="./couple-hero.jpg"
                      alt="Reuben Laldinthara and K. Lalmuanawmi"
                      onError={() => setCoupleImgFailed(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <CoupleFallbackPortrait />
                  )}
                </div>
              </div>
            </motion.div>

            {/* Interactive "Send Wedding Blessings / Duhthu Samna" Celebration Button */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={isGateOpen ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.25, duration: 0.7 }}
              className="mt-8 flex flex-col items-center"
            >
              <button
                type="button"
                onClick={triggerBlessingBurst}
                className="btn-gold-shimmer inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#FFF4CC]/70 px-6 py-3 text-xs font-bold tracking-[0.16em] text-[#0F241D] uppercase shadow-[0_10px_28px_rgba(212,175,55,0.32)] transition-transform duration-200 hover:scale-[1.04] active:scale-[0.96]"
              >
                <span>✨ Send Wedding Blessings</span>
                <span className="rounded-full bg-[#0F241D] px-2 py-0.5 text-[10px] font-semibold text-[#F3E2A9]">
                  {blessingsCount}
                </span>
              </button>
              <p className="mt-2 text-[11px] text-[#5C5549]">
                Duhthu Samna · Tap to send love &amp; prayers
              </p>
            </motion.div>

            {/* Interactive 3D Gold-Embossed Flip Cards (22 · DEC · 2026) & Live Countdown */}
            <div className="mt-12">
              <p className="mb-2 text-[11px] font-semibold tracking-[0.3em] text-[#C5A059] uppercase">
                Save The Date
              </p>
              <h2 className="font-serif text-3xl font-medium text-[#1C1B18] sm:text-4xl">
                Thawhlehni · Winter 2026
              </h2>

              <div className="mt-6 flex items-center justify-center gap-3 sm:gap-5">
                <KineticFlipCard
                  frontValue="22"
                  frontLabel="Ni"
                  backTitle="Thawhlehni"
                  backSubtitle="Tuesday"
                />
                <KineticFlipCard
                  frontValue="DEC"
                  frontLabel="Thla"
                  backTitle="December"
                  backSubtitle="Winter"
                />
                <KineticFlipCard
                  frontValue="2026"
                  frontLabel="Kum"
                  backTitle="01:00 PM"
                  backSubtitle="IST"
                />
              </div>
              <p className="mt-2.5 text-[11px] text-[#5C5549]/80">Tap or hover cards to flip</p>

              {/* Live Ticking Countdown */}
              <div className="mx-auto mt-7 max-w-lg rounded-3xl border border-[#C5A059]/45 bg-white/80 px-4 py-5 shadow-[0_14px_38px_rgba(28,27,24,0.06)] backdrop-blur-md sm:px-8">
                {countdown.isPast ? (
                  <p className="font-serif text-2xl italic text-[#0F241D]">
                    Vawiin hi kan inneih ni a ni e · Today is the Wedding Day
                  </p>
                ) : (
                  <div className="grid grid-cols-4 gap-2 sm:gap-4">
                    {[
                      { value: countdown.days, label: 'Days' },
                      { value: countdown.hours, label: 'Hours' },
                      { value: countdown.minutes, label: 'Minutes' },
                      { value: countdown.seconds, label: 'Seconds' },
                    ].map((unit) => (
                      <div
                        key={unit.label}
                        className="rounded-2xl border border-[#C5A059]/30 bg-gradient-to-b from-[#FFFDF9] to-[#F5EFE2] py-3 shadow-xs"
                      >
                        <span className="block font-serif text-2xl font-bold text-[#0F241D] sm:text-3xl">
                          {String(unit.value).padStart(2, '0')}
                        </span>
                        <span className="mt-0.5 block text-[10px] font-semibold tracking-[0.2em] text-[#C5A059] uppercase">
                          {unit.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2 (DEEP EMERALD VELVET #0B1F18): "OUR MOMENTS" PARALLAX MUSEUM GALLERY */}
        <section
          ref={momentsRef}
          id="moments"
          className="emerald-velvet-section scroll-mt-24 border-y border-[#D4AF37]/30 px-4 py-16 text-[#FAF7F2] sm:px-6 sm:py-22"
        >
          <div className="mx-auto max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="mb-10 text-center"
            >
              <p className="mb-2 text-[11px] font-semibold tracking-[0.3em] text-[#D4AF37] uppercase">
                Thlalak · Portrait Collection
              </p>
              <h2 className="gold-text-shimmer-light font-serif text-3xl font-semibold tracking-wide sm:text-4xl">
                Our Moments
              </h2>
              <div className="mt-3">
                <BotanicalDivider light />
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-4 sm:gap-7">
              {MOMENTS_GALLERY.map((photo, idx) => (
                <motion.div
                  key={photo.src}
                  style={{ y: idx % 2 === 0 ? parallaxOdd : parallaxEven }}
                  className={photo.offsetClass}
                >
                  <motion.button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                    aria-label={`View ${photo.alt} full screen`}
                    className="group relative w-full cursor-pointer text-left focus:outline-none"
                  >
                    {/* Golden Corner Brackets */}
                    <span className="pointer-events-none absolute -top-1.5 -left-1.5 z-20 h-4 w-4 border-t-2 border-l-2 border-[#D4AF37]" />
                    <span className="pointer-events-none absolute -top-1.5 -right-1.5 z-20 h-4 w-4 border-t-2 border-r-2 border-[#D4AF37]" />
                    <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 z-20 h-4 w-4 border-b-2 border-l-2 border-[#D4AF37]" />
                    <span className="pointer-events-none absolute -right-1.5 -bottom-1.5 z-20 h-4 w-4 border-r-2 border-b-2 border-[#D4AF37]" />

                    <div
                      className={`border border-[#D4AF37]/60 bg-gradient-to-b from-[#163329] to-[#0B1F18] shadow-[0_18px_45px_rgba(0,0,0,0.45)] transition-shadow duration-300 group-hover:shadow-[0_22px_55px_rgba(212,175,55,0.28)] ${
                        photo.style === 'arch'
                          ? 'rounded-t-full rounded-b-2xl p-2 pb-4'
                          : 'rounded-2xl p-2.5 pb-4'
                      }`}
                    >
                      <div
                        className={`relative aspect-[3/4] overflow-hidden border border-[#D4AF37]/35 bg-[#091712] ${
                          photo.style === 'arch' ? 'rounded-t-full rounded-b-xl' : 'rounded-xl'
                        }`}
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </div>
                      <div className="mt-2.5 flex items-center justify-between px-1">
                        <span className="font-serif text-sm italic font-medium text-[#F3E2A9] sm:text-base">
                          {photo.caption}
                        </span>
                        <Maximize2 className="h-3.5 w-3.5 text-[#D4AF37] opacity-75 transition-opacity group-hover:opacity-100" />
                      </div>
                    </div>
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3 (IVORY & GOLD ROYAL CREST CARDS): AN THIANTE & CEREMONY VENUE */}
        <section className="champagne-silk-section px-4 py-16 sm:px-6 sm:py-22">
          <div className="mx-auto max-w-2xl text-center">
            {/* An Thiante */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
            >
              <p className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.3em] text-[#C5A059] uppercase">
                <Crown className="h-3.5 w-3.5" />
                <span>An thiante · Wedding Party</span>
              </p>
              <h2 className="gold-text-shimmer mb-6 font-serif text-3xl font-semibold sm:text-4xl">
                With Us at the Altar
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="relative overflow-hidden rounded-2xl border border-[#C5A059]/55 bg-white/85 px-6 py-5 shadow-[0_14px_36px_rgba(28,27,24,0.07)] backdrop-blur-md">
                  <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#C5A059]/25" />
                  <p className="text-[10px] font-semibold tracking-[0.26em] text-[#C5A059] uppercase">
                    Best Man
                  </p>
                  <p className="mt-1.5 font-serif text-2xl font-semibold text-[#0F241D]">
                    {WEDDING_INFO.bestMan}
                  </p>
                </div>

                <div className="relative overflow-hidden rounded-2xl border border-[#C5A059]/55 bg-white/85 px-6 py-5 shadow-[0_14px_36px_rgba(28,27,24,0.07)] backdrop-blur-md">
                  <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#C5A059]/25" />
                  <p className="text-[10px] font-semibold tracking-[0.26em] text-[#C5A059] uppercase">
                    Maid of Honor
                  </p>
                  <p className="mt-1.5 font-serif text-2xl font-semibold text-[#0F241D]">
                    {WEDDING_INFO.maidOfHonor}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Ceremony Venue Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="relative mt-8 overflow-hidden rounded-3xl border border-[#C5A059]/55 bg-white/85 p-7 shadow-[0_18px_48px_rgba(28,27,24,0.08)] backdrop-blur-md sm:p-9"
            >
              <CardCornerOrnament className="absolute top-2.5 left-2.5" />
              <CardCornerOrnament className="absolute top-2.5 right-2.5 rotate-90" />
              <CardCornerOrnament className="absolute bottom-2.5 left-2.5 -rotate-90" />
              <CardCornerOrnament className="absolute right-2.5 bottom-2.5 rotate-180" />

              <p className="text-xs font-semibold tracking-[0.16em] text-[#0F241D] uppercase sm:text-sm">
                {WEDDING_INFO.dateLong}
              </p>
              <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug text-[#1C1B18] sm:text-3xl">
                {WEDDING_INFO.venueName}
              </h3>
              <p className="mt-1 text-sm text-[#5C5549]">{WEDDING_INFO.venueCity}</p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <a
                  href={WEDDING_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0F241D] bg-[#0F241D] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#FAF7F2] uppercase shadow-sm transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>View on Google Maps</span>
                </a>

                <button
                  type="button"
                  onClick={downloadWeddingIcs}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#C5A059]/70 bg-[#FAF7F2] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#1C1B18] uppercase transition-colors hover:border-[#C5A059] hover:bg-white"
                >
                  <CalendarPlus className="h-3.5 w-3.5 text-[#C5A059]" />
                  <span>Add to Calendar</span>
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 4 (EMERALD & GOLD): ORDER OF EVENTS */}
        <ProgrammeTabs />

        {/* SECTION 5 (CHAMPAGNE SILK): INTERACTIVE "THLALAK DAN TUR" CONCIERGE (#01-#44) */}
        <PhotoOrderList />

        {/* SECTION 6 (DEEP EMERALD VELVET): LAWMTHU SAWINA & DIGITAL INVITATION CARD */}
        <section
          id="card"
          className="emerald-velvet-section scroll-mt-24 border-t border-[#D4AF37]/30 px-4 py-16 text-[#FAF7F2] sm:px-6 sm:py-22"
        >
          <div className="mx-auto max-w-2xl space-y-12">
            {/* Luxury Parchment Gratitude Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/65 bg-gradient-to-b from-[#FFFDF9] to-[#F3E9D4] p-7 text-center text-[#1C1B18] shadow-[0_24px_60px_rgba(0,0,0,0.4)] sm:p-10"
            >
              <CardCornerOrnament className="absolute top-3 left-3" />
              <CardCornerOrnament className="absolute top-3 right-3 rotate-90" />
              <CardCornerOrnament className="absolute bottom-3 left-3 -rotate-90" />
              <CardCornerOrnament className="absolute right-3 bottom-3 rotate-180" />

              <Heart className="mx-auto mb-3 h-5 w-5 text-[#C5A059]" />
              <h2 className="font-serif text-2xl font-semibold tracking-[0.14em] text-[#0F241D] uppercase sm:text-3xl">
                {WEDDING_INFO.gratitudeHeading}
              </h2>
              <p className="mx-auto mt-4 max-w-lg font-serif text-lg leading-relaxed italic text-[#1C1B18] sm:text-xl">
                &ldquo;{WEDDING_INFO.gratitudeBody}&rdquo;
              </p>
              <p className="mt-5 text-sm font-semibold tracking-wide text-[#0F241D]">
                {WEDDING_INFO.gratitudeSignature}
              </p>
            </motion.div>

            {/* Interactive Printed Card Preview & Download */}
            <div className="text-center">
              <p className="mb-2 text-[11px] font-semibold tracking-[0.3em] text-[#D4AF37] uppercase">
                Digital Keepsake
              </p>
              <h2 className="gold-text-shimmer-light mb-6 font-serif text-3xl font-semibold sm:text-4xl">
                Invitation Card
              </h2>

              <div
                role="button"
                tabIndex={0}
                onClick={() => {
                  setCardZoom(1);
                  setCardModalOpen(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setCardZoom(1);
                    setCardModalOpen(true);
                  }
                }}
                aria-label="Open full-screen zoomable invitation card"
                className="group relative cursor-pointer transition-transform duration-300 hover:scale-[1.01]"
              >
                <PrintedCardArtwork />
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#F3E2A9]/85 group-hover:text-[#F3E2A9]">
                  <Maximize2 className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>Tap card to view full-screen</span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setCardZoom(1);
                    setCardModalOpen(true);
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#0A1813]/80 px-5 py-2.5 text-xs font-semibold tracking-wider text-[#FAF7F2] uppercase backdrop-blur-md transition-colors hover:bg-[#153027]"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>Preview Card</span>
                </button>

                <a
                  href={WEDDING_INFO.invitationPdfPath}
                  download="Reubena-Amuani-Invitation.pdf"
                  className="btn-gold-shimmer inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold tracking-wider text-[#0F241D] uppercase shadow-[0_10px_28px_rgba(212,175,55,0.3)] transition-transform duration-200 hover:scale-[1.02]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Invitation PDF</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Elegant Emerald & Gold Footer */}
      <footer className="emerald-velvet-section border-t border-[#D4AF37]/25 px-4 pt-10 pb-24 text-center text-[#FAF7F2]">
        <p className="gold-text-shimmer-light font-serif text-xl tracking-[0.22em]">
          R &amp; A · 22 December 2026
        </p>
        <p className="mt-1.5 text-xs text-[#FAF7F2]/65">
          Armed Veng South Presbyterian Kohhran Centenary Hall, Aizawl
        </p>
        <button
          type="button"
          onClick={scrollToTop}
          className="mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#0A1813]/80 px-5 py-2 text-xs font-semibold tracking-wider text-[#F3E2A9] uppercase transition-colors hover:bg-[#153027]"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5 text-[#D4AF37]" />
        </button>
      </footer>

      {/* Full-Screen Zoomable Card Modal Viewer */}
      <AnimatePresence>
        {cardModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#091712]/92 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Zoomable Digital Invitation Card"
            onClick={() => setCardModalOpen(false)}
          >
            <div
              className="mb-4 flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#0F241D]/90 px-3 py-1.5 text-[#FAF7F2]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setCardZoom((z) => Math.max(0.8, Number((z - 0.2).toFixed(2))))}
                aria-label="Zoom out"
                className="cursor-pointer rounded-full p-1.5 hover:bg-white/10"
              >
                <ZoomOut className="h-4 w-4 text-[#D4AF37]" />
              </button>
              <span className="min-w-[3.2rem] text-center text-xs font-medium">
                {Math.round(cardZoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setCardZoom((z) => Math.min(1.6, Number((z + 0.2).toFixed(2))))}
                aria-label="Zoom in"
                className="cursor-pointer rounded-full p-1.5 hover:bg-white/10"
              >
                <ZoomIn className="h-4 w-4 text-[#D4AF37]" />
              </button>
              <span className="mx-1 h-4 w-px bg-[#D4AF37]/30" />
              <button
                type="button"
                onClick={() => setCardModalOpen(false)}
                aria-label="Close card viewer"
                className="cursor-pointer rounded-full p-1.5 hover:bg-white/10"
              >
                <X className="h-4 w-4 text-[#FAF7F2]" />
              </button>
            </div>

            <div
              className="max-h-[82vh] w-full max-w-lg overflow-auto p-2"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                animate={{ scale: cardZoom }}
                transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                className="origin-top"
              >
                <PrintedCardArtwork />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Moments Photo Lightbox Viewer */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#091712]/94 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Couple Portrait Lightbox"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="mb-3 flex w-full max-w-xl items-center justify-between text-[#FAF7F2]"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="font-serif text-base italic text-[#F3E2A9]">
                {MOMENTS_GALLERY[lightboxIndex].caption} ({lightboxIndex + 1}/
                {MOMENTS_GALLERY.length})
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo lightbox"
                className="cursor-pointer rounded-full border border-[#D4AF37]/40 bg-[#0F241D] p-2 text-[#FAF7F2] hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className="relative flex max-h-[80vh] w-full max-w-xl items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null
                      ? 0
                      : (prev - 1 + MOMENTS_GALLERY.length) % MOMENTS_GALLERY.length
                  )
                }
                aria-label="Previous photo"
                className="absolute left-2 z-10 cursor-pointer rounded-full border border-[#D4AF37]/45 bg-[#0F241D]/85 p-2 text-[#F3E2A9] backdrop-blur-sm hover:bg-[#0F241D]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <motion.img
                key={MOMENTS_GALLERY[lightboxIndex].src}
                initial={{ opacity: 0.4, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                src={MOMENTS_GALLERY[lightboxIndex].src}
                alt={MOMENTS_GALLERY[lightboxIndex].alt}
                className="max-h-[78vh] w-auto rounded-2xl border border-[#D4AF37]/50 object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? 0 : (prev + 1) % MOMENTS_GALLERY.length
                  )
                }
                aria-label="Next photo"
                className="absolute right-2 z-10 cursor-pointer rounded-full border border-[#D4AF37]/45 bg-[#0F241D]/85 p-2 text-[#F3E2A9] backdrop-blur-sm hover:bg-[#0F241D]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
