import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUp,
  CalendarPlus,
  ChevronDown,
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
import { OwnerPortal } from './components/OwnerPortal';
import { PhotoOrderList } from './components/PhotoOrderList';
import { ProgrammeTabs } from './components/ProgrammeTabs';
import { SnowCanvas } from './components/SnowCanvas';
import { WEDDING_INFO } from './data/weddingData';
import { checkAndActivateOwnerDevice, recordSiteVisit } from './utils/visitorTracker';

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

async function downloadInvitationCardPng() {
  const w = 1080;
  const h = 1920;

  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const bgImg = new Image();
  bgImg.src = './invitation-card-bg.jpg';
  await new Promise<void>((resolve, reject) => {
    bgImg.onload = () => resolve();
    bgImg.onerror = () => reject(new Error('Failed to load card background'));
  });

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.drawImage(bgImg, 0, 0, w, h);

  // Top-Left Ivory Circle Typography (centered at centerX = 315, starting y = 390)
  const tlCenterX = 315;
  ctx.textAlign = 'center';

  ctx.fillStyle = '#4A4E45';
  ctx.font = '600 22px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('TOGETHER WITH THEIR', tlCenterX, 390);
  ctx.fillText('FAMILIES', tlCenterX, 420);

  // Centered "R" + "EUBEN LALDINTHARA"
  ctx.font = '400 72px "Great Vibes", cursive';
  const rW = ctx.measureText('R').width;
  ctx.font = '600 32px "Cormorant Garamond", Georgia, serif';
  const reubenRestW = ctx.measureText('EUBEN LALDINTHARA').width;
  const reubenStartX = tlCenterX - (rW + reubenRestW - 4) / 2;

  ctx.textAlign = 'left';
  ctx.fillStyle = '#A68341';
  ctx.font = '400 72px "Great Vibes", cursive';
  ctx.fillText('R', reubenStartX, 520);
  ctx.fillStyle = '#2F332E';
  ctx.font = '600 32px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('EUBEN LALDINTHARA', reubenStartX + rW - 4, 515);

  // Brushed-gold "&"
  ctx.textAlign = 'center';
  ctx.fillStyle = '#A68341';
  ctx.font = 'italic 600 44px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('&', tlCenterX, 584);

  // Centered "K" + ". LALMUANAWMI"
  ctx.font = '400 72px "Great Vibes", cursive';
  const kW = ctx.measureText('K').width;
  ctx.font = '600 32px "Cormorant Garamond", Georgia, serif';
  const amuaniRestW = ctx.measureText('. LALMUANAWMI').width;
  const amuaniStartX = tlCenterX - (kW + amuaniRestW - 4) / 2;

  ctx.textAlign = 'left';
  ctx.fillStyle = '#A68341';
  ctx.font = '400 72px "Great Vibes", cursive';
  ctx.fillText('K', amuaniStartX, 668);
  ctx.fillStyle = '#2F332E';
  ctx.font = '600 32px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('. LALMUANAWMI', amuaniStartX + kW - 4, 663);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#4A4E45';
  ctx.font = '600 21px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('INVITE YOU TO THEIR', tlCenterX, 742);
  ctx.fillText('WEDDING CELEBRATION', tlCenterX, 772);

  // Bottom-Right Ivory Circle Typography (centerX = 815, maxWidth = 420, starting y = 880)
  const brCenterX = 815;
  const brMaxW = 420;
  ctx.textAlign = 'center';

  // Calendar-Clock Outline Icon (#A68341)
  ctx.strokeStyle = '#A68341';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeRect(brCenterX - 24, 888, 48, 44);
  ctx.beginPath();
  ctx.moveTo(brCenterX - 24, 904);
  ctx.lineTo(brCenterX + 24, 904);
  ctx.moveTo(brCenterX - 12, 880);
  ctx.lineTo(brCenterX - 12, 892);
  ctx.moveTo(brCenterX + 12, 880);
  ctx.lineTo(brCenterX + 12, 892);
  ctx.stroke();

  ctx.fillStyle = '#3E4239';
  ctx.font = '600 28px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('THAWHLEHNI,', brCenterX, 986, brMaxW);
  ctx.fillText('22ND DECEMBER 2026', brCenterX, 1026, brMaxW);

  ctx.fillStyle = '#5C6156';
  ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText("AT ONE O'CLOCK IN", brCenterX, 1068, brMaxW);
  ctx.fillText('THE AFTERNOON', brCenterX, 1094, brMaxW);

  // Map-Pin Outline Icon (#A68341)
  ctx.strokeStyle = '#A68341';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(brCenterX, 1196, 16, Math.PI, 0, false);
  ctx.lineTo(brCenterX, 1234);
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(brCenterX, 1196, 5.5, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#3E4239';
  ctx.font = '600 28px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('ARMED VENG SOUTH', brCenterX, 1292, brMaxW);

  ctx.fillStyle = '#5C6156';
  ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('PRESBYTERIAN KOHHRAN', brCenterX, 1330, brMaxW);
  ctx.fillText('CENTENARY HALL', brCenterX, 1356, brMaxW);
  ctx.fillText('AIZAWL, MIZORAM', brCenterX, 1392, brMaxW);

  const link = document.createElement('a');
  link.download = 'Reubena-Amuani-Invitation-Card.png';
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function PrintedCardArtwork() {
  return (
    <div className="relative mx-auto aspect-[9/16] w-full max-w-[380px] overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.42)] sm:max-w-[460px] md:max-w-[540px]">
      <img
        src="./invitation-card-bg.jpg"
        alt="Inneih Sawmna — Reubena & Amuani Wedding Invitation Card"
        className="pointer-events-none h-full w-full object-cover"
      />

      {/* Top Ornate Gold Header */}
      <div className="absolute inset-x-3 top-[2.5%] z-10 text-center">
        <h3
          className="font-serif text-[22px] font-semibold tracking-[0.06em] uppercase sm:text-[28px] md:text-[32px]"
          style={{
            background: 'linear-gradient(180deg, #E7C66E 0%, #B8872C 52%, #8C6218 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 1px 1px rgba(60, 40, 8, 0.25))',
          }}
        >
          Inneih Sawmna
        </h3>
        <div className="mx-auto mt-0.5 flex w-48 items-center justify-center gap-1.5 sm:w-64">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#B8872C]/75" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#B8872C]" />
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#B8872C]/75" />
        </div>
      </div>

      {/* Upper-Left Ivory Curve: Exact Mizo Invitation Text & Signature (enlarged for crisp readability) */}
      <div className="absolute top-[11.5%] left-[3%] z-10 w-[61%] px-2 text-left text-[#151411] sm:px-3">
        <p className="font-serif text-[11px] leading-[1.44] font-semibold sm:text-[14px] sm:leading-[1.52] md:text-[15.5px] md:leading-[1.55]">
          Ni 22 December, 2026
          <br />
          (Thawhlehni) Dar 1:00 pm hian
          <br />
          kan Fapa Reuben Laldinthara
          <br />
          leh K. Lalmuanawmi d/o
          <br />
          K. Lalrokima, Armed Veng South
          <br />
          te, Kohhran Centenary Hall
          <br />
          Presbyterian Kohhran Armed
          <br />
          Veng South-ah an innei dawn a,
          <br />
          an inneih min hriatpui a min
          <br />
          lawmpui tur leh Mo lawmna ruai
          <br />
          kan in lama min kilpui turin
          <br />
          kan sawm a che u.
        </p>

        <div className="my-2.5 h-[1.5px] w-4/5 bg-[#2F2C26]/70 sm:my-3.5" />

        <div className="w-4/5 text-center font-serif text-[11px] leading-[1.45] font-semibold text-[#151411] sm:text-[14px] md:text-[15.5px]">
          <p>H. Thanghnuna</p>
          <p>&amp;</p>
          <p>Lalthakimi te nupa,</p>
          <p className="italic">Armed Veng South</p>
        </div>
      </div>

      {/* Lower-Right Ivory Curve: Reubena & Amuani Gold Calligraphy */}
      <div className="absolute top-[48%] right-[2%] bottom-[10%] left-[53%] z-10 flex flex-col items-center justify-center px-1 text-center">
        <p
          style={{
            fontFamily: '"Great Vibes", cursive',
            background: 'linear-gradient(180deg, #DFBC62 0%, #AD7D24 55%, #845B13 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 1px 1px rgba(60, 40, 8, 0.22))',
          }}
          className="px-1 text-[34px] leading-[1.1] font-normal sm:text-[44px] md:text-[50px]"
        >
          Reubena
        </p>
        <p
          style={{
            fontFamily: '"Great Vibes", cursive',
            background: 'linear-gradient(180deg, #DFBC62 0%, #AD7D24 55%, #845B13 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 1px 1px rgba(60, 40, 8, 0.22))',
          }}
          className="my-0.5 text-[30px] leading-none font-normal sm:my-1 sm:text-[38px] md:text-[44px]"
        >
          &amp;
        </p>
        <p
          style={{
            fontFamily: '"Great Vibes", cursive',
            background: 'linear-gradient(180deg, #DFBC62 0%, #AD7D24 55%, #845B13 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 1px 1px rgba(60, 40, 8, 0.22))',
          }}
          className="px-1 text-[34px] leading-[1.1] font-normal sm:text-[44px] md:text-[50px]"
        >
          Amuani
        </p>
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

const ROMAN_NUMERALS = [
  'I',
  'II',
  'III',
  'IV',
  'V',
  'VI',
  'VII',
  'VIII',
  'IX',
  'X',
  'XI',
  'XII',
  'XIII',
  'XIV',
] as const;

const GALLERY_PORTRAITS = Array.from({ length: 14 }, (_, i) => ({
  src: `./${i + 1}.jpeg`,
  alt: `Reubena & Amuani portrait ${i + 1}`,
  caption: `${ROMAN_NUMERALS[i]} · Our Moments`,
  arched: i % 2 === 0,
}));

export function App() {
  const [isGateOpen, setIsGateOpen] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);
  const snowPausedRef = useRef(false);
  const musicRef = useRef<MusicPlayerHandle | null>(null);
  const [showNavDock, setShowNavDock] = useState(false);
  const [isAtBottom, setIsAtBottom] = useState(false);
  const [coupleImgFailed, setCoupleImgFailed] = useState(false);
  const [countdown, setCountdown] = useState<CountdownState>(getCountdown);
  const [cardModalOpen, setCardModalOpen] = useState(false);
  const [cardZoom, setCardZoom] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [blessingParticles, setBlessingParticles] = useState<BlessingParticle[]>([]);
  const [blessingToast, setBlessingToast] = useState(false);
  const [ownerAuthorized, setOwnerAuthorized] = useState<boolean>(() => checkAndActivateOwnerDevice());

  useEffect(() => {
    void recordSiteVisit();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Show bottom navigation dock only after scrolling down (scrollY >= 140px) & track bottom proximity, throttled via rAF
  useEffect(() => {
    let ticking = false;
    const updateScrollState = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const cardEl = document.getElementById('card');
      const cardVisible = cardEl ? cardEl.getBoundingClientRect().top <= window.innerHeight * 0.35 : false;
      const docBottom =
        Math.ceil(window.innerHeight + scrollTop) >= document.documentElement.scrollHeight - 60;

      setShowNavDock(scrollTop >= 140);
      setIsAtBottom(cardVisible || docBottom);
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
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleMobileScroll = () => {
    if (isAtBottom) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const sectionIds = ['sawmna', 'programme', 'moments', 'thlalak-order', 'card'];

    // 2. If currently visible section is taller than the screen, step through it (75% viewport)
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom > window.innerHeight + 120) {
          window.scrollBy({ top: Math.round(window.innerHeight * 0.75), behavior: 'smooth' });
          return;
        }
      }
    }

    // 3. Advance to the next section below the upper third of the screen (> 28% down)
    const threshold = window.innerHeight * 0.28;
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top > threshold) {
          const targetY = window.scrollY + rect.top - 16;
          window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
          return;
        }
      }
    }

    // 4. Fallback: guaranteed forward movement
    window.scrollBy({ top: Math.round(window.innerHeight * 0.75), behavior: 'smooth' });
  };

  const handleCurtainStart = () => {
    snowPausedRef.current = false;
    setIsRevealing(true);
    musicRef.current?.startWithFade();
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

  const marqueeItems = [...GALLERY_PORTRAITS, ...GALLERY_PORTRAITS];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#FAF6EE] text-[#1C1B18]">
      {/* Always-Falling Offscreen-Sprite 60fps Crystalline Snowfall (paused only during 2.6s curtain glide) */}
      <SnowCanvas pausedRef={snowPausedRef} />

      {/* Royal Cover & 2.6s 60fps Curtain Opening */}
      <CoverGate
        onCurtainStart={handleCurtainStart}
        onCurtainComplete={handleCurtainComplete}
      />

      {/* Minimal Top-Right Play/Pause Icon Button */}
      <MusicPlayer ref={musicRef} visible={isRevealing} />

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

      {/* Mobile Floating Smart Scroll Button (above bottom nav bar on right) */}
      {isGateOpen && (
        <button
          type="button"
          onClick={handleMobileScroll}
          aria-label="Scroll page"
          className="fixed right-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-40 flex h-11 w-11 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-[#C8A45D]/60 bg-[#14261E]/90 text-[#F3E2A9] shadow-[0_8px_22px_rgba(12,35,27,0.35)] transition-transform duration-200 hover:scale-105 active:scale-95 md:hidden"
        >
          <ChevronDown
            className={`h-5 w-5 text-[#D4AF37] transition-transform duration-300 ${isAtBottom ? 'rotate-180' : 'rotate-0'
              }`}
          />
        </button>
      )}

      {/* Bottom Navigation Bar — Appears Only on Scroll (scrollY >= 140px), compact pill on desktop */}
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
        className="fixed bottom-0 left-1/2 z-40 w-full max-w-lg px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] transition-all duration-300 ease-out md:bottom-4 md:w-auto md:max-w-none md:px-0 md:pb-0"
      >
        <div className="flex items-center justify-between gap-0.5 rounded-full border border-[#D4AF37]/60 bg-[#0F241D]/95 px-1.5 py-1 shadow-[0_10px_28px_rgba(9,23,18,0.36)] md:justify-center md:gap-1.5 md:px-3 md:py-1.5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-full px-2 py-2 text-[10.5px] font-semibold tracking-wide text-[#FAF7F2] transition-colors hover:bg-[#D4AF37] hover:text-[#0F241D] md:px-3.5 md:py-1.5 md:text-xs"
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
          {/* Full-Viewport First Screen: gently fades/scales in during second half of 8.5s curtain reveal */}
          <div
            style={{
              willChange: 'transform, opacity',
              opacity: isRevealing ? 1 : 0.25,
              transform: isRevealing ? 'scale(1)' : 'scale(0.97)',
              transition: 'opacity 4.5s ease-out 2.5s, transform 4.5s ease-out 2.5s',
            }}
            className="relative z-10 mx-auto flex min-h-[100dvh] max-w-2xl flex-col justify-center pt-10 pb-14 text-center"
          >
            <div className="mb-3">
              <BotanicalDivider />
            </div>

            <div className="mx-auto inline-flex items-center gap-1.5 rounded-full border border-[#C5A059]/50 bg-[#FFFDF9] px-3.5 py-1.5 shadow-xs sm:gap-2 sm:px-4">
              <Sparkles className="h-3 w-3 shrink-0 text-[#C5A059]" />
              <span className="text-[9.5px] font-semibold tracking-[0.18em] text-[#0F241D] uppercase sm:text-[11px] sm:tracking-[0.22em]">
                {WEDDING_INFO.kicker}
              </span>
              <Sparkles className="h-3 w-3 shrink-0 text-[#C5A059]" />
            </div>

            <h1 className="gold-text-shimmer mt-4 pb-1 font-serif text-[2.5rem] leading-[1.1] font-semibold tracking-tight sm:text-5xl md:text-7xl">
              Reubena <span className="italic font-normal">&amp;</span> Amuani
            </h1>

            <p className="mt-1.5 font-serif text-base tracking-wide text-[#5C5549] sm:text-xl md:text-2xl">
              {WEDDING_INFO.groomFull} &amp; {WEDDING_INFO.brideFull}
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

              <div className="relative z-10 w-64 rounded-2xl border-2 border-[#D4AF37]/80 bg-[#FFFDF9] p-2 shadow-[0_20px_48px_rgba(15,36,29,0.16)] sm:w-72">
                <div className="relative overflow-hidden rounded-xl border border-[#C5A059]/50 bg-[#FFFDF9]">
                  {!coupleImgFailed ? (
                    <img
                      src="./couple-hero-featured.jpg"
                      alt="Inneih Sawmna — Reuben and Amuani, 22nd Dec 2026, 1:00 PM, Armed Veng South Presbyterian Kohhran Hall"
                      onError={() => setCoupleImgFailed(true)}
                      className="block h-auto w-full object-cover"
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

          {/* Below-the-fold: Save The Date, Countdown, An Thiante & Ceremony Card with Flanking Side Portraits */}
          <div className="relative z-10 mx-auto max-w-6xl pb-16 text-center sm:pb-22 lg:grid lg:grid-cols-[200px_minmax(0,42rem)_200px] lg:items-center lg:justify-center lg:gap-8 xl:grid-cols-[240px_minmax(0,42rem)_240px]">

            {/* Left Side Portrait (Desktop): Best Man */}
            <div className="hidden lg:flex lg:flex-col lg:items-center">
              <div className="relative w-full overflow-hidden rounded-3xl border-2 border-[#D4AF37]/65 bg-[#FFFDF9] p-2.5 shadow-[0_18px_42px_rgba(15,36,29,0.14)]">
                <div className="pointer-events-none absolute inset-1.5 rounded-2xl border border-[#C5A059]/30" />
                <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#C5A059]/40">
                  <img
                    src="./best-man-1.jpg"
                    alt={`Best Man — ${WEDDING_INFO.bestMan}`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="pt-3 pb-1 text-center">
                  <p className="text-[10px] font-semibold tracking-[0.26em] text-[#C5A059] uppercase">
                    Best Man
                  </p>
                  <p className="mt-0.5 font-serif text-base font-semibold text-[#0F241D]">
                    {WEDDING_INFO.bestMan}
                  </p>
                </div>
              </div>
            </div>

            {/* Center Column */}
            <div className="mx-auto w-full max-w-2xl">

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

              <div className="mx-auto mt-7 max-w-sm rounded-3xl border border-[#C5A059]/45 bg-[#FFFDF9] px-3 py-4 shadow-sm sm:max-w-lg sm:px-8 sm:py-5">
                {countdown.isPast ? (
                  <p className="font-serif text-xl italic text-[#0F241D] sm:text-2xl">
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
                        className="rounded-2xl border border-[#C5A059]/30 bg-[#FAF6EE] py-2.5 sm:py-3"
                      >
                        <span className="block font-serif text-xl font-bold text-[#0F241D] sm:text-3xl">
                          {String(unit.value).padStart(2, '0')}
                        </span>
                        <span className="mt-0.5 block text-[9px] font-semibold tracking-[0.16em] text-[#C5A059] uppercase sm:text-[10px] sm:tracking-[0.2em]">
                          {unit.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Wedding Party (An Thiante: Clean Name Cards like before) & Ceremony Venue */}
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

              {/* Mobile-only side-by-side portraits below the name cards */}
              <div className="mt-4 grid grid-cols-2 gap-3 lg:hidden">
                <div className="overflow-hidden rounded-2xl border border-[#C5A059]/55 bg-[#FFFDF9] p-2 shadow-sm">
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-xl border border-[#C5A059]/35">
                    <img
                      src="./best-man-1.jpg"
                      alt={`Best Man — ${WEDDING_INFO.bestMan}`}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#C5A059]/55 bg-[#FFFDF9] p-2 shadow-sm">
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-xl border border-[#C5A059]/35">
                    <img
                      src="./maid-of-honor-1.jpg"
                      alt={`Maid of Honor — ${WEDDING_INFO.maidOfHonor}`}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              {/* Restored Clean Original Official Ceremony Card + Exact Google Maps Link */}
              <div className="relative mt-6 overflow-hidden rounded-3xl border border-[#C5A059]/55 bg-[#FFFDF9] p-5 shadow-sm sm:p-8">
                <CardCornerOrnament className="absolute top-2.5 left-2.5" />
                <CardCornerOrnament className="absolute top-2.5 right-2.5 rotate-90" />
                <CardCornerOrnament className="absolute bottom-2.5 left-2.5 -rotate-90" />
                <CardCornerOrnament className="absolute right-2.5 bottom-2.5 rotate-180" />

                <p className="text-xs font-semibold tracking-[0.14em] text-[#0F241D] uppercase sm:text-sm sm:tracking-[0.16em]">
                  {WEDDING_INFO.dateLong}
                </p>
                <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-[#1C1B18] sm:text-3xl">
                  {WEDDING_INFO.venueName}
                </h3>
                <p className="mt-1 text-sm text-[#5C5549]">{WEDDING_INFO.venueCity}</p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <a
                    href={WEDDING_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    referrerPolicy="no-referrer"
                    onClick={(e) => {
                      const win = window.open(WEDDING_INFO.mapsUrl, '_blank', 'noopener,noreferrer');
                      if (win) e.preventDefault();
                    }}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#0F241D] bg-[#0F241D] px-6 py-3 text-xs font-semibold tracking-wider text-[#FAF7F2] uppercase transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] sm:w-auto"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>📍 Open Location in Google Maps</span>
                  </a>

                  <button
                    type="button"
                    onClick={downloadWeddingIcs}
                    className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#C5A059]/70 bg-[#FAF6EE] px-6 py-3 text-xs font-semibold tracking-wider text-[#1C1B18] uppercase transition-colors hover:border-[#C5A059] hover:bg-white sm:w-auto"
                  >
                    <CalendarPlus className="h-3.5 w-3.5 text-[#C5A059]" />
                    <span>Add to Calendar</span>
                  </button>
                </div>
              </div>
            </div>
            </div>

            {/* Right Side Portrait (Desktop): Maid of Honor */}
            <div className="hidden lg:flex lg:flex-col lg:items-center">
              <div className="relative w-full overflow-hidden rounded-3xl border-2 border-[#D4AF37]/65 bg-[#FFFDF9] p-2.5 shadow-[0_18px_42px_rgba(15,36,29,0.14)]">
                <div className="pointer-events-none absolute inset-1.5 rounded-2xl border border-[#C5A059]/30" />
                <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#C5A059]/40">
                  <img
                    src="./maid-of-honor-1.jpg"
                    alt={`Maid of Honor — ${WEDDING_INFO.maidOfHonor}`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="pt-3 pb-1 text-center">
                  <p className="text-[10px] font-semibold tracking-[0.26em] text-[#C5A059] uppercase">
                    Maid of Honor
                  </p>
                  <p className="mt-0.5 font-serif text-base font-semibold text-[#0F241D]">
                    {WEDDING_INFO.maidOfHonor}
                  </p>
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

          {/* Continuous Horizontal Marquee starting at Photo 1 (Flush Left, 100vw) */}
          <div className="relative left-0 mt-10 w-screen overflow-hidden py-4">
            <div className="animate-marquee-ltr flex items-center justify-start gap-4 sm:gap-6">
              {marqueeItems.map((photo, idx) => {
                const realIdx = idx % GALLERY_PORTRAITS.length;
                const floatClass = idx % 2 === 0 ? 'float-portrait-odd' : 'float-portrait-even';
                return (
                  <button
                    key={`${photo.src}-${idx}`}
                    type="button"
                    onClick={() => setLightboxIndex(realIdx)}
                    aria-label={`View ${photo.alt} full screen`}
                    className={`group w-44 shrink-0 cursor-pointer text-left focus:outline-none md:w-56 ${floatClass}`}
                  >
                    <div
                      className={`border border-[#D4AF37]/70 bg-[#0A1813] p-1.5 shadow-[0_12px_28px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:scale-[1.03] md:p-2 ${photo.arched ? 'rounded-t-full rounded-b-xl' : 'rounded-2xl'
                        }`}
                    >
                      <div
                        className={`relative h-64 w-full overflow-hidden border border-[#C5A059]/40 bg-[#071712] md:h-72 ${photo.arched ? 'rounded-t-full rounded-b-lg' : 'rounded-xl'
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

              <div className="mx-auto mt-6 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={() => {
                    setCardZoom(1);
                    setCardModalOpen(true);
                  }}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#0A1813] px-5 py-3 text-xs font-semibold tracking-wider text-[#FAF7F2] uppercase transition-colors hover:bg-[#153027]"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>Preview Card</span>
                </button>

                <button
                  type="button"
                  onClick={downloadInvitationCardPng}
                  className="btn-gold-shimmer inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-wider text-[#0F241D] uppercase shadow-md transition-transform duration-200 hover:scale-[1.02]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Invitation Card</span>
                </button>

                <a
                  href={WEDDING_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#0A1813] px-5 py-3 text-xs font-semibold tracking-wider text-[#F3E2A9] uppercase transition-colors hover:bg-[#153027]"
                >
                  <span>📍 Venue Location</span>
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
          className="mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#0A1813] px-5 py-2 text-xs font-semibold tracking-wider text-[#F3E2A9] uppercase transition-colors hover:bg-[#153027]"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5 text-[#D4AF37]" />
        </button>
      </footer>

      {/* Private Owner Visitor Portal (only visible on this authorized computer) */}
      <OwnerPortal
        authorized={ownerAuthorized}
        onRevoke={() => setOwnerAuthorized(false)}
      />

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
