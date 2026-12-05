import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUp,
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  Download,
  Heart,
  MapPin,
  Maximize2,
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
  // Dec 22, 2026 1:00 PM - 4:30 PM IST (UTC+05:30) = 07:30:00Z - 11:00:00Z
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

  return (
    <button
      type="button"
      onClick={() => setFlipped((prev) => !prev)}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      aria-label={`${frontValue} ${frontLabel} — ${backTitle}`}
      className="perspective-1000 group relative h-28 w-24 cursor-pointer focus:outline-none sm:h-34 sm:w-32"
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="preserve-3d relative h-full w-full"
      >
        {/* Front Face */}
        <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#D4AF37]/60 bg-gradient-to-b from-[#FFFFFF] via-[#FAF7F2] to-[#F2E9D8] p-3 shadow-[0_12px_28px_rgba(197,160,89,0.16),inset_0_1px_0_rgba(255,255,255,0.9)]">
          <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#C5A059]/25" />
          <span className="font-serif text-3xl font-semibold tracking-tight text-[#1C1B18] sm:text-4xl">
            {frontValue}
          </span>
          <span className="mt-1 text-[10px] font-semibold tracking-[0.26em] text-[#C5A059] uppercase">
            {frontLabel}
          </span>
        </div>

        {/* Back Face */}
        <div
          style={{ transform: 'rotateY(180deg)' }}
          className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#D4AF37]/75 bg-gradient-to-b from-[#0F241D] to-[#091712] p-3 text-center shadow-[0_12px_28px_rgba(15,36,29,0.28)]"
        >
          <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#D4AF37]/30" />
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
      {/* Soft radial gold glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 38%, rgba(212,175,55,0.22), transparent 62%)',
        }}
      />
      {/* Botanical winter arch ornament */}
      <svg
        viewBox="0 0 220 260"
        className="relative z-10 h-44 w-44 text-[#D4AF37] sm:h-52 sm:w-52"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M35 235V115C35 65 68 28 110 28C152 28 185 65 185 115V235"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        <path
          d="M46 235V118C46 74 75 40 110 40C145 40 174 74 174 118V235"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeDasharray="3 4"
          strokeOpacity="0.45"
        />
        {/* Winter pine & botanical sprigs */}
        <path
          d="M110 56C95 72 88 88 92 106C104 94 110 78 110 56Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <path
          d="M110 56C125 72 132 88 128 106C116 94 110 78 110 56Z"
          fill="currentColor"
          fillOpacity="0.12"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        {/* Intertwined Wedding Rings */}
        <circle cx="98" cy="145" r="22" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.85" />
        <circle cx="122" cy="145" r="22" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.85" />
        <path
          d="M110 120L113 125L110 130L107 125Z"
          fill="#F3E2A9"
        />
      </svg>
      <p className="relative z-10 -mt-3 font-serif text-3xl italic tracking-wider text-[#F3E2A9]">
        {WEDDING_INFO.monogram}
      </p>
      <p className="relative z-10 mt-1 text-[10px] tracking-[0.3em] text-[#D4AF37]/80 uppercase">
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
      <path d="M4 60V14C4 8.477 8.477 4 14 4H60" stroke="currentColor" strokeWidth="1.2" />
      <path d="M10 54V16C10 12.686 12.686 10 16 10H54" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.6" />
      <circle cx="14" cy="14" r="2" fill="currentColor" />
    </svg>
  );
}

function PrintedCardArtwork() {
  return (
    <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-[#C5A059]/60 bg-gradient-to-b from-[#FFFDF9] via-[#FAF5EA] to-[#F3EAD8] p-6 text-center shadow-[0_18px_45px_rgba(28,27,24,0.12)] sm:p-8">
      <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#C5A059]/35" />
      <CardCornerOrnament className="absolute top-3 left-3" />
      <CardCornerOrnament className="absolute top-3 right-3 rotate-90" />
      <CardCornerOrnament className="absolute bottom-3 left-3 -rotate-90" />
      <CardCornerOrnament className="absolute right-3 bottom-3 rotate-180" />

      <div className="relative z-10 py-3">
        <p className="text-[10px] font-semibold tracking-[0.32em] text-[#C5A059] uppercase">
          {WEDDING_INFO.kicker}
        </p>
        <div className="my-4 inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#C5A059]/50 bg-[#0F241D] font-serif text-xl italic text-[#F3E2A9]">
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
        <div className="mt-5 rounded-xl border border-[#C5A059]/25 bg-white/60 px-4 py-3 text-[11px] leading-relaxed text-[#5C5549]">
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
    arched: true,
    offsetClass: '',
  },
  {
    src: './couple-2.jpg',
    alt: 'Reuben & Amuani sharing a candid smile',
    caption: 'Joyful Hearts',
    arched: false,
    offsetClass: 'sm:mt-8',
  },
  {
    src: './couple-3.jpg',
    alt: 'Reuben & Amuani seated portrait',
    caption: 'Grace & Warmth',
    arched: false,
    offsetClass: '',
  },
  {
    src: './couple-4.jpg',
    alt: 'Reuben & Amuani winter portrait with tulips',
    caption: '22 · 12 · 2026',
    arched: true,
    offsetClass: 'sm:mt-8',
  },
];

export function App() {
  const [isGateOpen, setIsGateOpen] = useState(false);
  const [snowPaused, setSnowPaused] = useState(false);
  const [coupleImgFailed, setCoupleImgFailed] = useState(false);
  const [countdown, setCountdown] = useState<CountdownState>(getCountdown);
  const [cardModalOpen, setCardModalOpen] = useState(false);
  const [cardZoom, setCardZoom] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleOpenInvitation = () => {
    setIsGateOpen(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="ivory-silk-bg relative min-h-screen text-[#1C1B18]">
      {/* Continuous GPU-Accelerated Falling Snow */}
      <SnowCanvas paused={snowPaused} variant={isGateOpen ? 'ivory' : 'emerald'} />

      {/* Full-Screen Velvet Cover Gate */}
      <CoverGate isOpen={isGateOpen} onOpen={handleOpenInvitation} />

      {/* Floating Top-Right Music & Snow Controls */}
      <MusicPlayer
        visible={isGateOpen}
        shouldAutoPlay={isGateOpen}
        snowPaused={snowPaused}
        onToggleSnow={() => setSnowPaused((p) => !p)}
      />

      {/* Floating Glassmorphic Navigation Pill Dock */}
      {isGateOpen && (
        <motion.nav
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Primary navigation"
          className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2"
        >
          <div className="flex items-center gap-1 rounded-full border border-[#C5A059]/40 bg-white/80 px-2 py-1.5 shadow-[0_10px_30px_rgba(28,27,24,0.12)] backdrop-blur-md sm:gap-2 sm:px-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-wide text-[#1C1B18] transition-colors hover:bg-[#0F241D] hover:text-[#FAF7F2] sm:px-3.5 sm:text-xs"
              >
                {link.label}
              </a>
            ))}
          </div>
        </motion.nav>
      )}

      <main className="pb-24">
        {/* A. EDITORIAL HERO SECTION */}
        <section id="sawmna" className="relative scroll-mt-8 px-4 pt-20 pb-12 sm:px-6 sm:pt-24">
          <div className="mx-auto max-w-2xl text-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={isGateOpen ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35, duration: 0.7 }}
              className="text-[11px] font-semibold tracking-[0.32em] text-[#C5A059] uppercase sm:text-xs"
            >
              {WEDDING_INFO.kicker}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={isGateOpen ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.48, duration: 0.75 }}
              className="mt-4 font-serif text-5xl leading-none font-medium tracking-tight text-[#1C1B18] sm:text-6xl"
            >
              Reuben <span className="italic text-[#C5A059]">&amp;</span> Amuani
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isGateOpen ? { opacity: 1 } : {}}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="mt-2.5 font-serif text-lg tracking-wide text-[#5C5549] sm:text-xl"
            >
              {WEDDING_INFO.groomFull} &amp; {WEDDING_INFO.brideFull}
            </motion.p>

            {/* Arched Portrait Frame (rounded-t-full) with Double Gold Hairline Border */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={isGateOpen ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.65, duration: 0.85 }}
              className="mx-auto mt-9 w-64 sm:w-72"
            >
              <div className="relative rounded-t-full border border-[#C5A059]/65 p-2 shadow-[0_24px_60px_rgba(15,36,29,0.14)]">
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border border-[#C5A059]/40 bg-[#0F241D]">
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

            {/* Wedding Party (An thiante) */}
            <div className="mx-auto mt-10 max-w-lg rounded-3xl border border-[#C5A059]/30 bg-white/75 px-6 py-5 shadow-xs backdrop-blur-md">
              <p className="text-[11px] font-semibold tracking-[0.28em] text-[#C5A059] uppercase">
                An thiante
              </p>
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
                <div>
                  <p className="text-[11px] tracking-wider text-[#5C5549] uppercase">Best Man</p>
                  <p className="mt-0.5 font-serif text-xl font-semibold text-[#1C1B18]">
                    {WEDDING_INFO.bestMan}
                  </p>
                </div>
                <div className="border-t border-[#C5A059]/20 pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                  <p className="text-[11px] tracking-wider text-[#5C5549] uppercase">Maid of Honor</p>
                  <p className="mt-0.5 font-serif text-xl font-semibold text-[#1C1B18]">
                    {WEDDING_INFO.maidOfHonor}
                  </p>
                </div>
              </div>
            </div>

            {/* Ceremony Date & Venue Card */}
            <div className="mx-auto mt-6 max-w-lg rounded-3xl border border-[#C5A059]/35 bg-white/75 p-6 shadow-[0_14px_40px_rgba(28,27,24,0.06)] backdrop-blur-md sm:p-7">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#0F241D] uppercase sm:text-sm">
                {WEDDING_INFO.dateLong}
              </p>
              <h2 className="mt-3 font-serif text-2xl font-semibold leading-snug text-[#1C1B18]">
                {WEDDING_INFO.venueName}
              </h2>
              <p className="mt-1 text-sm text-[#5C5549]">{WEDDING_INFO.venueCity}</p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <a
                  href={WEDDING_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0F241D] bg-[#0F241D] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#FAF7F2] uppercase transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>View on Google Maps</span>
                </a>

                <button
                  type="button"
                  onClick={downloadWeddingIcs}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#C5A059]/65 bg-[#FAF7F2] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#1C1B18] uppercase transition-colors hover:border-[#C5A059] hover:bg-white"
                >
                  <CalendarPlus className="h-3.5 w-3.5 text-[#C5A059]" />
                  <span>Add to Calendar</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* B. KINETIC DATE REVEAL & LIVE WINTER COUNTDOWN */}
        <section className="px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-2 text-[11px] font-semibold tracking-[0.3em] text-[#C5A059] uppercase">
              Save The Date
            </p>
            <h2 className="font-serif text-3xl font-medium text-[#1C1B18] sm:text-4xl">
              Thawhlehni · Winter 2026
            </h2>

            {/* Three 3D Gold-Embossed Flip Cards */}
            <div className="mt-7 flex items-center justify-center gap-3 sm:gap-5">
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
            <p className="mt-3 text-[11px] text-[#5C5549]/80">Tap or hover cards to flip</p>

            {/* Live Countdown */}
            <div className="mx-auto mt-8 max-w-lg rounded-3xl border border-[#C5A059]/30 bg-white/75 px-4 py-6 shadow-xs backdrop-blur-md sm:px-8">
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
                      className="rounded-2xl border border-[#C5A059]/25 bg-[#FAF7F2]/90 py-3"
                    >
                      <span className="block font-serif text-2xl font-semibold text-[#0F241D] sm:text-3xl">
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
        </section>

        {/* B2. OUR MOMENTS (THLALAK) EDITORIAL GALLERY */}
        <section id="moments" className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-18">
          <div className="mx-auto max-w-2xl">
            <div className="mb-8 text-center">
              <p className="mb-2 text-[11px] font-semibold tracking-[0.3em] text-[#C5A059] uppercase">
                Thlalak · Portrait Collection
              </p>
              <h2 className="font-serif text-3xl font-medium tracking-wide text-[#1C1B18] sm:text-4xl">
                Our Moments
              </h2>
              <div className="mx-auto mt-3 flex items-center justify-center gap-2">
                <span className="h-px w-10 bg-[#C5A059]/40" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[#C5A059]" />
                <span className="h-px w-10 bg-[#C5A059]/40" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {MOMENTS_GALLERY.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`View ${photo.alt} full screen`}
                  className={`group relative cursor-pointer text-left focus:outline-none ${photo.offsetClass}`}
                >
                  <div
                    className={`border border-[#C5A059]/45 bg-white/60 p-1.5 shadow-[0_14px_34px_rgba(28,27,24,0.08)] backdrop-blur-sm transition-shadow duration-300 group-hover:shadow-[0_18px_42px_rgba(197,160,89,0.22)] ${
                      photo.arched ? 'rounded-t-full rounded-b-2xl' : 'rounded-2xl'
                    }`}
                  >
                    <div
                      className={`relative aspect-[3/4] overflow-hidden border border-[#C5A059]/25 bg-[#0F241D]/10 ${
                        photo.arched ? 'rounded-t-full rounded-b-xl' : 'rounded-xl'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#091712]/70 via-[#091712]/20 to-transparent px-3 pt-8 pb-2.5 opacity-90 transition-opacity duration-300">
                        <span className="font-serif text-sm italic tracking-wide text-[#FAF7F2]">
                          {photo.caption}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* C. ORDER OF EVENTS (TABBED TIMELINE) */}
        <ProgrammeTabs />

        {/* D. SEARCHABLE "THLALAK DAN TUR" DIRECTORY (ALL 44 GROUPS) */}
        <PhotoOrderList />

        {/* E. LAWMTHU SAWINA & DIGITAL INVITATION CARD VIEWER */}
        <section id="card" className="scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-2xl space-y-10">
            {/* Luxury Parchment Gratitude Card */}
            <div className="relative overflow-hidden rounded-3xl border border-[#C5A059]/45 bg-gradient-to-b from-[#FFFDF9] to-[#F5EFE2] p-7 text-center shadow-[0_16px_45px_rgba(28,27,24,0.06)] sm:p-10">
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
            </div>

            {/* Interactive Printed Card Preview & Download */}
            <div className="text-center">
              <p className="mb-2 text-[11px] font-semibold tracking-[0.3em] text-[#C5A059] uppercase">
                Digital Keepsake
              </p>
              <h2 className="mb-6 font-serif text-3xl font-medium text-[#1C1B18] sm:text-4xl">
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
                <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5549] group-hover:text-[#0F241D]">
                  <Maximize2 className="h-3.5 w-3.5 text-[#C5A059]" />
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
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C5A059]/60 bg-white/80 px-5 py-2.5 text-xs font-semibold tracking-wider text-[#1C1B18] uppercase backdrop-blur-md transition-colors hover:bg-white"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-[#C5A059]" />
                  <span>Preview Card</span>
                </button>

                <a
                  href={WEDDING_INFO.invitationPdfPath}
                  download="Reubena-Amuani-Invitation.pdf"
                  className="btn-gold-shimmer inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold tracking-wider text-[#0F241D] uppercase shadow-sm transition-transform duration-200 hover:scale-[1.02]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Invitation PDF</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Elegant Footer */}
      <footer className="border-t border-[#C5A059]/25 bg-[#FAF7F2]/80 px-4 pt-10 pb-24 text-center">
        <p className="font-serif text-xl tracking-[0.2em] text-[#1C1B18]">
          R &amp; A · 22 December 2026
        </p>
        <p className="mt-1 text-xs text-[#5C5549]">
          Armed Veng South Presbyterian Kohhran Centenary Hall, Aizawl
        </p>
        <button
          type="button"
          onClick={scrollToTop}
          className="mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C5A059]/45 bg-white/80 px-4 py-2 text-xs font-semibold tracking-wider text-[#0F241D] uppercase transition-colors hover:bg-white"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5 text-[#C5A059]" />
        </button>
      </footer>

      {/* Full-Screen Zoomable Card Modal Viewer */}
      <AnimatePresence>
        {cardModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#091712]/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Zoomable Digital Invitation Card"
            onClick={() => setCardModalOpen(false)}
          >
            {/* Modal Controls */}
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
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#091712]/92 p-4 backdrop-blur-md"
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
