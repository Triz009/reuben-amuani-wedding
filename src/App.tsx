import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
import { MusicPlayer, type MusicPlayerHandle } from './components/MusicPlayer';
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
    'PRODID:-//Reubena and Amuani//Inneih Sawmna//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:reubena-amuani-20261222@inneihsawmna.local',
    'DTSTAMP:20261205T000000Z',
    'DTSTART:20261222T073000Z',
    'DTEND:20261222T110000Z',
    'SUMMARY:Reubena & Amuani — Inneihna (Wedding Ceremony)',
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
  link.download = 'Reubena-Amuani-Wedding-22Dec2026.ics';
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
      className="perspective-1000 group relative h-28 w-24 cursor-pointer focus:outline-none sm:h-36 sm:w-32"
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        style={{ willChange: 'transform' }}
        className="preserve-3d relative h-full w-full"
      >
        <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#C5A059]/75 bg-gradient-to-b from-[#FFFDF9] via-[#FAF3E1] to-[#EFE1C0] p-3 shadow-sm">
          <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#C5A059]/35" />
          <span className="font-serif text-3xl font-bold tracking-tight text-[#0F241D] sm:text-4xl">
            {frontValue}
          </span>
          <span className="mt-1 text-[10px] font-bold tracking-[0.26em] text-[#9C762C] uppercase">
            {frontLabel}
          </span>
        </div>

        <div
          style={{ transform: 'rotateY(180deg)' }}
          className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#D4AF37] bg-gradient-to-b from-[#163329] to-[#0A1813] p-3 text-center shadow-sm"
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

function downloadInvitationCardPng() {
  const w = 1200;
  const h = 1680;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Rich Royal Emerald Velvet Outer Frame (#0B241C -> #13382C)
  const emeraldGrad = ctx.createLinearGradient(0, 0, w, h);
  emeraldGrad.addColorStop(0, '#0B241C');
  emeraldGrad.addColorStop(0.5, '#13382C');
  emeraldGrad.addColorStop(1, '#091E17');
  ctx.fillStyle = emeraldGrad;
  ctx.fillRect(0, 0, w, h);

  // Warm gold ambient glow behind arch
  const glow = ctx.createRadialGradient(w / 2, h * 0.34, 80, w / 2, h * 0.34, 600);
  glow.addColorStop(0, 'rgba(212, 175, 55, 0.22)');
  glow.addColorStop(1, 'rgba(212, 175, 55, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Double metallic gold hairline border
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 36, w - 72, h - 72);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(52, 52, w - 104, h - 104);

  // Art-Deco / botanical corner flourishes on emerald frame
  const drawEmeraldCorner = (cx: number, cy: number, sx: number, sy: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(sx, sy);
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 85);
    ctx.lineTo(0, 14);
    ctx.lineTo(14, 0);
    ctx.lineTo(85, 0);
    ctx.stroke();
    ctx.fillStyle = '#D4AF37';
    ctx.beginPath();
    ctx.arc(20, 20, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  drawEmeraldCorner(64, 64, 1, 1);
  drawEmeraldCorner(w - 64, 64, -1, 1);
  drawEmeraldCorner(64, h - 64, 1, -1);
  drawEmeraldCorner(w - 64, h - 64, -1, -1);

  // 2. Sunlit Ivory-Marble Arch Centerpiece
  const ax = 110;
  const ay = 135;
  const aw = w - 220;
  const ah = h - 250;
  const archR = aw / 2;
  const br = 24;

  const drawArchPath = () => {
    ctx.beginPath();
    ctx.moveTo(ax, ay + archR);
    ctx.arc(ax + archR, ay + archR, archR, Math.PI, 0, false);
    ctx.lineTo(ax + aw, ay + ah - br);
    ctx.quadraticCurveTo(ax + aw, ay + ah, ax + aw - br, ay + ah);
    ctx.lineTo(ax + br, ay + ah);
    ctx.quadraticCurveTo(ax, ay + ah, ax, ay + ah - br);
    ctx.closePath();
  };

  drawArchPath();
  const ivoryGrad = ctx.createLinearGradient(0, ay, 0, ay + ah);
  ivoryGrad.addColorStop(0, '#FFFDF9');
  ivoryGrad.addColorStop(0.55, '#FAF3E4');
  ivoryGrad.addColorStop(1, '#F2E7D0');
  ctx.fillStyle = ivoryGrad;
  ctx.fill();

  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Botanical floral clusters (white roses, jasmine, gold-tipped leaves) at top curve & bottom corners
  const drawRoseCluster = (rx: number, ry: number, scale = 1) => {
    ctx.save();
    ctx.translate(rx, ry);
    ctx.scale(scale, scale);
    // Gold-tipped leaves
    ctx.fillStyle = '#194233';
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 1.5;
    [
      [-34, 8, -0.5],
      [34, 8, 0.5],
      [0, -34, 0],
    ].forEach(([lx, ly, rot]) => {
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, 22, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });
    // White rose petals
    [
      [-18, 6, 18],
      [18, 6, 18],
      [0, -4, 24],
    ].forEach(([px, py, pr]) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#C5A059';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    ctx.fillStyle = '#D4AF37';
    ctx.beginPath();
    ctx.arc(0, -4, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  drawRoseCluster(w / 2, ay + 6, 1.15);
  drawRoseCluster(ax + 34, ay + ah - 22, 0.95);
  drawRoseCluster(ax + aw - 34, ay + ah - 22, 0.95);

  ctx.textAlign = 'center';

  // Top metallic-gold monogram medallion
  ctx.fillStyle = '#0F241D';
  ctx.beginPath();
  ctx.arc(w / 2, 295, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#F3E2A9';
  ctx.font = 'italic 600 46px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('R & A', w / 2, 311);

  ctx.fillStyle = '#9C762C';
  ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('BY THE GRACE OF GOD · INNEIH SAWMNA', w / 2, 410);

  // Names
  ctx.fillStyle = '#0F241D';
  ctx.font = '600 66px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(WEDDING_INFO.groomFull, w / 2, 515);

  ctx.fillStyle = '#C5A059';
  ctx.font = 'italic 500 50px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('&', w / 2, 582);

  ctx.fillStyle = '#0F241D';
  ctx.font = '600 66px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(WEDDING_INFO.brideFull, w / 2, 655);

  // Ornate divider
  ctx.strokeStyle = 'rgba(197, 160, 89, 0.75)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 140, 712);
  ctx.lineTo(w / 2 + 140, 712);
  ctx.stroke();

  // Date & Venue
  ctx.fillStyle = '#0F241D';
  ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('THAWHLEHNI, 22 DECEMBER 2026 · 01:00 PM', w / 2, 780);

  ctx.fillStyle = '#1C1B18';
  ctx.font = '600 34px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(WEDDING_INFO.venueName, w / 2, 850);
  ctx.fillStyle = '#5C5549';
  ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(WEDDING_INFO.venueCity, w / 2, 895);

  // Lawmthu Sawina Box
  const bx = 175;
  const by = 965;
  const bw = w - 350;
  const bh = 470;
  ctx.fillStyle = 'rgba(255, 253, 249, 0.85)';
  ctx.fillRect(bx, by, bw, bh);
  ctx.strokeStyle = 'rgba(197, 160, 89, 0.6)';
  ctx.lineWidth = 2;
  ctx.strokeRect(bx, by, bw, bh);

  ctx.fillStyle = '#9C762C';
  ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(WEDDING_INFO.gratitudeHeading, w / 2, by + 64);

  const gratitudeText =
    'Vawiina kan fate inneihna min lawmpuia, hun hlu tak senga min tawmpui tu zawng zawng te chungah lawmthu kan sawi a, in lama mo lawmna ruai kan buatsaihte min kilsak theuh turin kan sawm che u.';
  ctx.fillStyle = '#1C1B18';
  ctx.font = 'italic 28px "Cormorant Garamond", Georgia, serif';
  const words = `"${gratitudeText}"`.split(' ');
  let line = '';
  let ty = by + 128;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > bw - 80) {
      ctx.fillText(line, w / 2, ty);
      line = word;
      ty += 42;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, w / 2, ty);

  ctx.fillStyle = '#0F241D';
  ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(WEDDING_INFO.gratitudeSignature, w / 2, by + bh - 48);

  const link = document.createElement('a');
  link.download = 'Reubena-Amuani-Invitation-Card.png';
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function CardFloralAccent({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 60" fill="none" className={`pointer-events-none ${className}`} aria-hidden="true">
      <ellipse cx="22" cy="34" rx="14" ry="6" transform="rotate(-24 22 34)" fill="#184031" stroke="#D4AF37" strokeWidth="0.9" />
      <ellipse cx="68" cy="34" rx="14" ry="6" transform="rotate(24 68 34)" fill="#184031" stroke="#D4AF37" strokeWidth="0.9" />
      <circle cx="32" cy="30" r="10" fill="#FFFFFF" stroke="#C5A059" strokeWidth="0.8" />
      <circle cx="58" cy="30" r="10" fill="#FFFFFF" stroke="#C5A059" strokeWidth="0.8" />
      <circle cx="45" cy="24" r="13" fill="#FFFDF9" stroke="#D4AF37" strokeWidth="0.9" />
      <circle cx="45" cy="24" r="2.5" fill="#D4AF37" />
    </svg>
  );
}

function PrintedCardArtwork() {
  return (
    <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-3xl border-2 border-[#D4AF37]/80 bg-gradient-to-b from-[#0B241C] via-[#13382C] to-[#091E17] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:p-6">
      {/* Double metallic gold hairline border */}
      <div className="pointer-events-none absolute inset-2 rounded-2xl border border-[#D4AF37]/50" />
      <CardCornerOrnament className="absolute top-3 left-3 text-[#D4AF37]" />
      <CardCornerOrnament className="absolute top-3 right-3 rotate-90 text-[#D4AF37]" />
      <CardCornerOrnament className="absolute bottom-3 left-3 -rotate-90 text-[#D4AF37]" />
      <CardCornerOrnament className="absolute right-3 bottom-3 rotate-180 text-[#D4AF37]" />

      {/* Sunlit Ivory-Marble Arch Centerpiece */}
      <div
        className="relative z-10 overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FAF3E4] to-[#F2E7D0] px-5 pt-10 pb-8 text-center sm:px-7"
        style={{
          borderRadius: '9999px 9999px 16px 16px',
          border: '2px solid #D4AF37',
        }}
      >
        <CardFloralAccent className="mx-auto -mt-6 mb-1 h-11 w-20" />

        <div className="mx-auto my-2 inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#D4AF37]/85 bg-[#0F241D] font-serif text-lg italic text-[#F3E2A9] shadow-sm">
          {WEDDING_INFO.monogram}
        </div>

        <p className="mt-2 text-[9px] font-bold tracking-[0.28em] text-[#9C762C] uppercase sm:text-[10px]">
          BY THE GRACE OF GOD · INNEIH SAWMNA
        </p>

        <h3 className="mt-3 font-serif text-2xl font-semibold text-[#0F241D] sm:text-3xl">
          {WEDDING_INFO.groomFull}
          <span className="my-0.5 block font-serif text-lg italic font-normal text-[#C5A059]">&amp;</span>
          {WEDDING_INFO.brideFull}
        </h3>

        <div className="my-3">
          <BotanicalDivider />
        </div>

        <p className="text-[11px] font-bold tracking-wider text-[#0F241D] uppercase">
          THAWHLEHNI, 22 DECEMBER 2026 · 01:00 PM
        </p>
        <p className="mt-1.5 font-serif text-base font-semibold text-[#1C1B18] sm:text-lg">
          {WEDDING_INFO.venueName}
        </p>
        <p className="mt-0.5 text-[11px] text-[#5C5549]">{WEDDING_INFO.venueCity}</p>

        <div className="mt-4 rounded-xl border border-[#C5A059]/45 bg-[#FFFDF9]/90 px-4 py-3 text-[11px] leading-relaxed text-[#5C5549]">
          <p className="font-bold tracking-wider text-[#0F241D] uppercase">
            {WEDDING_INFO.gratitudeHeading}
          </p>
          <p className="mt-1 italic">
            &ldquo;Vawiina kan fate inneihna min lawmpuia, hun hlu tak senga min tawmpui tu zawng zawng te chungah lawmthu kan sawi a, in lama mo lawmna ruai kan buatsaihte min kilsak theuh turin kan sawm che u.&rdquo;
          </p>
          <p className="mt-1.5 font-semibold text-[#0F241D]">
            {WEDDING_INFO.gratitudeSignature}
          </p>
        </div>

        <CardFloralAccent className="absolute -bottom-2 -left-3 h-10 w-16 opacity-90" />
        <CardFloralAccent className="absolute -right-3 -bottom-2 h-10 w-16 -scale-x-100 opacity-90" />
      </div>
    </div>
  );
}

const NAV_LINKS = [
  { href: '#sawmna', label: 'Sawmna' },
  { href: '#programme', label: 'Programme' },
  { href: '#moments', label: 'Moments' },
  { href: '#thlalak-order', label: 'Thlalak Dan Tur' },
  { href: '#card', label: 'Card' },
];

const GALLERY_PORTRAITS = [
  {
    src: './couple-hero.jpg',
    alt: 'Reubena & Amuani holding hands with winter bouquet',
    caption: 'I · The Promise',
    arched: true,
  },
  {
    src: './couple-2.jpg',
    alt: 'Reubena & Amuani sharing a candid smile',
    caption: 'II · Together',
    arched: false,
  },
  {
    src: './couple-3.jpg',
    alt: 'Reubena & Amuani seated portrait',
    caption: 'III · Forever',
    arched: true,
  },
  {
    src: './couple-4.jpg',
    alt: 'Reubena & Amuani winter portrait with tulips',
    caption: 'IV · Grace',
    arched: false,
  },
];

export function App() {
  const [isGateOpen, setIsGateOpen] = useState(false);
  const snowPausedRef = useRef(false);
  const musicRef = useRef<MusicPlayerHandle | null>(null);
  const [showNavDock, setShowNavDock] = useState(false);
  const [coupleImgFailed, setCoupleImgFailed] = useState(false);
  const [countdown, setCountdown] = useState<CountdownState>(getCountdown);
  const [cardModalOpen, setCardModalOpen] = useState(false);
  const [cardZoom, setCardZoom] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [blessingParticles, setBlessingParticles] = useState<BlessingParticle[]>([]);
  const [blessingToast, setBlessingToast] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Show bottom navigation dock only after scrolling down (scrollY >= 140px), throttled via rAF
  useEffect(() => {
    let ticking = false;
    const updateScrollState = () => {
      setShowNavDock(window.scrollY >= 140);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCurtainStart = () => {
    snowPausedRef.current = true;
    window.setTimeout(() => {
      musicRef.current?.startWithFade();
    }, 160);
  };

  const handleCurtainComplete = () => {
    snowPausedRef.current = false;
    setIsGateOpen(true);
  };

  const triggerBlessingBurst = () => {
    const baseId = Date.now();
    const kinds: BlessingParticle['kind'][] = ['heart', 'petal', 'spark'];
    const burst: BlessingParticle[] = Array.from({ length: 20 }, (_, idx) => ({
      id: baseId + idx,
      x: 10 + Math.random() * 80,
      drift: (Math.random() - 0.5) * 80,
      delay: Math.random() * 0.4,
      duration: 2.0 + Math.random() * 1.0,
      kind: kinds[idx % kinds.length],
    }));

    setBlessingParticles((prev) => [...prev.slice(-24), ...burst]);
    setBlessingToast(true);

    window.setTimeout(() => {
      setBlessingParticles((prev) => prev.filter((p) => p.id < baseId));
    }, 3300);

    window.setTimeout(() => {
      setBlessingToast(false);
    }, 2700);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const marqueeItems = [
    ...GALLERY_PORTRAITS,
    ...GALLERY_PORTRAITS,
    ...GALLERY_PORTRAITS,
    ...GALLERY_PORTRAITS,
  ];

  return (
    <div className="relative min-h-screen bg-[#FAF6EE] text-[#1C1B18]">
      {/* Always-Falling Offscreen-Sprite 60fps Crystalline Snowfall (paused only during 2.6s curtain glide) */}
      <SnowCanvas pausedRef={snowPausedRef} />

      {/* Royal Cover & 2.6s 60fps Curtain Opening */}
      <CoverGate
        onCurtainStart={handleCurtainStart}
        onCurtainComplete={handleCurtainComplete}
      />

      {/* Minimal Top-Right Play/Pause Icon Button */}
      <MusicPlayer ref={musicRef} visible={isGateOpen} />

      {/* Celebratory Blessing Shower Overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
        <AnimatePresence>
          {blessingParticles.map((p) => (
            <motion.span
              key={p.id}
              initial={{ y: '100vh', x: `${p.x}vw`, opacity: 0, scale: 0.7 }}
              animate={{
                y: '-12vh',
                x: `calc(${p.x}vw + ${p.drift}px)`,
                opacity: [0, 1, 1, 0],
                scale: [0.8, 1.15, 1],
              }}
              transition={{ duration: p.duration, delay: p.delay, ease: 'easeOut' }}
              style={{ willChange: 'transform, opacity' }}
              className="absolute text-lg sm:text-2xl"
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
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed top-18 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#D4AF37]/80 bg-[#0F241D] px-5 py-2 text-xs font-medium tracking-wide text-[#F3E2A9] shadow-lg"
          >
            ✨ Wedding Blessings · Thank you for blessing Reubena &amp; Amuani!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation Bar — Appears Only on Scroll (scrollY >= 140px) */}
      <nav
        aria-label="Primary navigation"
        style={{
          willChange: 'transform, opacity',
          transform:
            isGateOpen && showNavDock
              ? 'translate3d(-50%, 0, 0)'
              : 'translate3d(-50%, 28px, 0)',
          opacity: isGateOpen && showNavDock ? 1 : 0,
          pointerEvents: isGateOpen && showNavDock ? 'auto' : 'none',
        }}
        className="fixed bottom-4 left-1/2 z-40 transition-all duration-300 ease-out"
      >
        <div className="flex items-center gap-0.5 rounded-full border border-[#D4AF37]/60 bg-[#0F241D]/95 px-2 py-1.5 shadow-[0_10px_28px_rgba(9,23,18,0.34)] sm:gap-1.5 sm:px-3">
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
      </nav>

      <main>
        {/* SECTION 1 (FIRST VIEW): CLEAN 100SVH "INNEIH SAWMNA" HERO */}
        <section
          id="sawmna"
          className="champagne-silk-section relative scroll-mt-8 overflow-hidden px-4 sm:px-6"
        >
          {/* Full-Viewport First Screen: Only Sawmna Hero visible on open */}
          <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-2xl flex-col justify-center pt-8 pb-16 text-center">
            <div className="mb-3">
              <BotanicalDivider />
            </div>

            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#C5A059]/50 bg-[#FFFDF9] px-4 py-1.5 shadow-xs">
              <Sparkles className="h-3 w-3 text-[#C5A059]" />
              <span className="text-[10px] font-semibold tracking-[0.22em] text-[#0F241D] uppercase sm:text-[11px]">
                {WEDDING_INFO.kicker}
              </span>
              <Sparkles className="h-3 w-3 text-[#C5A059]" />
            </div>

            <h1 className="gold-text-shimmer mt-4 pb-1 font-serif text-5xl leading-[1.02] font-semibold tracking-tight sm:text-7xl">
              Reubena <span className="italic font-normal">&amp;</span> Amuani
            </h1>

            <p className="mt-2 font-serif text-lg tracking-wide text-[#5C5549] sm:text-2xl">
              {WEDDING_INFO.groomFull} &amp; {WEDDING_INFO.brideFull}
            </p>

            <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-[#5C5549] sm:text-sm">
              Pathian khawngaihna zarah kan inneihna ni min hmanpui tura kan sawm che u hi min tihlimin kan lawm takzet a ni.
            </p>

            {/* Classic Gold-Halo Framed Couple Portrait */}
            <div className="relative mx-auto mt-8 flex w-68 items-center justify-center sm:w-80">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-5 h-76 w-76 animate-[spin_60s_linear_infinite] text-[#C5A059]/45 sm:h-88 sm:w-88"
              >
                <svg viewBox="0 0 320 320" fill="none" className="h-full w-full">
                  <circle cx="160" cy="160" r="152" stroke="currentColor" strokeWidth="1" strokeDasharray="5 7" />
                  <circle cx="160" cy="160" r="142" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.6" />
                  <path
                    d="M160 2L164 11L160 20L156 11L160 2Z M160 300L164 309L160 318L156 309L160 300Z M2 160L11 156L20 160L11 164L2 160Z M300 160L309 156L318 160L309 164L300 160Z"
                    fill="currentColor"
                  />
                </svg>
              </div>

              <div className="relative z-10 w-60 rounded-t-full border-2 border-[#D4AF37]/80 bg-[#FFFDF9] p-2 shadow-[0_20px_48px_rgba(15,36,29,0.16)] sm:w-68">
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
            </div>

            {/* Interactive "Send Wedding Blessings" Button (without public counter) */}
            <div className="mt-7 flex flex-col items-center">
              <button
                type="button"
                onClick={triggerBlessingBurst}
                className="btn-gold-shimmer inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#0F241D]/20 px-7 py-3 text-xs font-bold tracking-[0.16em] text-[#0F241D] uppercase shadow-md transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
              >
                <span>✨ Send Wedding Blessings</span>
              </button>
              <p className="mt-2 text-[11px] text-[#5C5549]">
                With Love &amp; Prayers · Tap to send your blessings
              </p>
            </div>
          </div>

          {/* Below-the-fold: Save The Date, Countdown, An Thiante & Original Ceremony Card */}
          <div className="relative z-10 mx-auto max-w-2xl pb-16 text-center sm:pb-22">

            {/* Date Flip Cards & Countdown */}
            <div className="pt-4">
              <p className="mb-2 text-[11px] font-semibold tracking-[0.3em] text-[#C5A059] uppercase">
                Save The Date
              </p>
              <h2 className="font-serif text-3xl font-medium text-[#1C1B18] sm:text-4xl">
                Thawhlehni · 22 December 2026
              </h2>

              <div className="mt-6 flex items-center justify-center gap-3 sm:gap-5">
                <KineticFlipCard frontValue="22" frontLabel="Ni" backTitle="Thawhlehni" backSubtitle="Tuesday" />
                <KineticFlipCard frontValue="DEC" frontLabel="Thla" backTitle="December" backSubtitle="22 Dec" />
                <KineticFlipCard frontValue="2026" frontLabel="Kum" backTitle="01:00 PM" backSubtitle="IST" />
              </div>
              <p className="mt-2.5 text-[11px] text-[#5C5549]/80">Tap or hover cards to flip</p>

              <div className="mx-auto mt-7 max-w-lg rounded-3xl border border-[#C5A059]/45 bg-[#FFFDF9] px-4 py-5 shadow-sm sm:px-8">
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
                        className="rounded-2xl border border-[#C5A059]/30 bg-[#FAF6EE] py-3"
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

            {/* Wedding Party (An Thiante) & Ceremony Venue */}
            <div className="mt-12 text-center">
              <p className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.3em] text-[#C5A059] uppercase">
                <Crown className="h-3.5 w-3.5" />
                <span>An thiante · Wedding Party</span>
              </p>
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="relative overflow-hidden rounded-2xl border border-[#C5A059]/55 bg-[#FFFDF9] px-6 py-4 shadow-sm">
                  <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#C5A059]/25" />
                  <p className="text-[10px] font-semibold tracking-[0.26em] text-[#C5A059] uppercase">
                    Best Man
                  </p>
                  <p className="mt-1 font-serif text-2xl font-semibold text-[#0F241D]">
                    {WEDDING_INFO.bestMan}
                  </p>
                </div>

                <div className="relative overflow-hidden rounded-2xl border border-[#C5A059]/55 bg-[#FFFDF9] px-6 py-4 shadow-sm">
                  <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#C5A059]/25" />
                  <p className="text-[10px] font-semibold tracking-[0.26em] text-[#C5A059] uppercase">
                    Maid of Honor
                  </p>
                  <p className="mt-1 font-serif text-2xl font-semibold text-[#0F241D]">
                    {WEDDING_INFO.maidOfHonor}
                  </p>
                </div>
              </div>

              {/* Restored Clean Original Official Ceremony Card + Exact Google Maps Link */}
              <div className="relative mt-6 overflow-hidden rounded-3xl border border-[#C5A059]/55 bg-[#FFFDF9] p-7 shadow-sm sm:p-9">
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
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0F241D] bg-[#0F241D] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#FAF7F2] uppercase transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>📍 Open Location in Google Maps</span>
                  </a>

                  <button
                    type="button"
                    onClick={downloadWeddingIcs}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#C5A059]/70 bg-[#FAF6EE] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#1C1B18] uppercase transition-colors hover:border-[#C5A059] hover:bg-white"
                  >
                    <CalendarPlus className="h-3.5 w-3.5 text-[#C5A059]" />
                    <span>Add to Calendar</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2 (EMERALD & GOLD): ORDER OF EVENTS */}
        <ProgrammeTabs />

        {/* SECTION 3 (DEEP EMERALD / VELVET): FLOATING LEFT-TO-RIGHT HORIZONTAL PHOTO GALLERY */}
        <section
          id="moments"
          className="emerald-velvet-section cv-section scroll-mt-24 overflow-hidden border-b border-[#D4AF37]/30 py-16 text-[#FAF7F2] sm:py-22"
        >
          <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
            <p className="mb-2 text-[11px] font-semibold tracking-[0.3em] text-[#D4AF37] uppercase">
              Thlalak · Our Moments
            </p>
            <h2 className="gold-text-shimmer-light font-serif text-3xl font-semibold tracking-wide sm:text-4xl">
              Floating Portrait Gallery
            </h2>
            <div className="mt-3">
              <BotanicalDivider light />
            </div>
            <p className="mt-2 text-xs text-[#FAF7F2]/65">
              Tap any portrait to view full-screen
            </p>
          </div>

          {/* Continuous Left-to-Right Horizontal Marquee (Flush Left, 100vw) */}
          <div className="relative left-0 mt-10 w-screen overflow-hidden py-4">
            <div className="animate-marquee-ltr flex items-center justify-start gap-5 sm:gap-8">
              {marqueeItems.map((photo, idx) => {
                const realIdx = idx % GALLERY_PORTRAITS.length;
                const floatClass = idx % 2 === 0 ? 'float-portrait-odd' : 'float-portrait-even';
                return (
                  <button
                    key={`${photo.src}-${idx}`}
                    type="button"
                    onClick={() => setLightboxIndex(realIdx)}
                    aria-label={`View ${photo.alt} full screen`}
                    className={`group w-56 shrink-0 cursor-pointer text-left focus:outline-none sm:w-64 ${floatClass}`}
                  >
                    <div
                      className={`border border-[#D4AF37]/70 bg-[#0A1813] p-2 shadow-[0_14px_32px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:scale-[1.03] ${
                        photo.arched ? 'rounded-t-full rounded-b-xl' : 'rounded-2xl'
                      }`}
                    >
                      <div
                        className={`relative aspect-[3/4] overflow-hidden border border-[#C5A059]/40 bg-[#071712] ${
                          photo.arched ? 'rounded-t-full rounded-b-lg' : 'rounded-xl'
                        }`}
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading="lazy"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between px-1">
                      <span className="font-serif text-xs tracking-[0.2em] text-[#F3E2A9] uppercase sm:text-sm">
                        {photo.caption}
                      </span>
                      <Maximize2 className="h-3 w-3 text-[#D4AF37]/80" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4 (CHAMPAGNE SILK): ROYAL WEDDING DIRECTORY LEDGER (#01-#44) */}
        <PhotoOrderList />

        {/* SECTION 5 (DEEP EMERALD VELVET): LAWMTHU SAWINA & DIGITAL INVITATION CARD */}
        <section
          id="card"
          className="emerald-velvet-section cv-section scroll-mt-24 border-t border-[#D4AF37]/30 px-4 py-16 text-[#FAF7F2] sm:px-6 sm:py-22"
        >
          <div className="mx-auto max-w-2xl space-y-12">
            <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/65 bg-gradient-to-b from-[#FFFDF9] to-[#F3E9D4] p-7 text-center text-[#1C1B18] shadow-xl sm:p-10">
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
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#0A1813] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#FAF7F2] uppercase transition-colors hover:bg-[#153027]"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>Preview Card</span>
                </button>

                <button
                  type="button"
                  onClick={downloadInvitationCardPng}
                  className="btn-gold-shimmer inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold tracking-wider text-[#0F241D] uppercase shadow-md transition-transform duration-200 hover:scale-[1.02]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Invitation Card</span>
                </button>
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
          className="mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#0A1813] px-5 py-2 text-xs font-semibold tracking-wider text-[#F3E2A9] uppercase transition-colors hover:bg-[#153027]"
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
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#091712]/95 p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Zoomable Digital Invitation Card"
            onClick={() => setCardModalOpen(false)}
          >
            <div
              className="mb-4 flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#0F241D] px-3 py-1.5 text-[#FAF7F2]"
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
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#091712]/96 p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Couple Portrait Lightbox"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="mb-3 flex w-full max-w-xl items-center justify-between text-[#FAF7F2]"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="font-serif text-base tracking-wider text-[#F3E2A9] uppercase">
                {GALLERY_PORTRAITS[lightboxIndex].caption} ({lightboxIndex + 1}/
                {GALLERY_PORTRAITS.length})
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
                      : (prev - 1 + GALLERY_PORTRAITS.length) % GALLERY_PORTRAITS.length
                  )
                }
                aria-label="Previous photo"
                className="absolute left-2 z-10 cursor-pointer rounded-full border border-[#D4AF37]/50 bg-[#0F241D]/90 p-2 text-[#F3E2A9] hover:bg-[#0F241D]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <motion.img
                key={GALLERY_PORTRAITS[lightboxIndex].src}
                initial={{ opacity: 0.4, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                src={GALLERY_PORTRAITS[lightboxIndex].src}
                alt={GALLERY_PORTRAITS[lightboxIndex].alt}
                className="max-h-[78vh] w-auto rounded-sm border border-[#D4AF37]/60 object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? 0 : (prev + 1) % GALLERY_PORTRAITS.length
                  )
                }
                aria-label="Next photo"
                className="absolute right-2 z-10 cursor-pointer rounded-full border border-[#D4AF37]/50 bg-[#0F241D]/90 p-2 text-[#F3E2A9] hover:bg-[#0F241D]"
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
