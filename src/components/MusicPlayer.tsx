import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Disc3, Snowflake, Volume2, VolumeX } from 'lucide-react';

interface MusicPlayerProps {
  visible: boolean;
  shouldAutoPlay: boolean;
  snowPaused: boolean;
  onToggleSnow: () => void;
}

// Note frequencies in Hz (D Major)
const N = {
  D1: 36.71,
  F1s: 46.25,
  G1: 49.0,
  A1: 55.0,
  B1: 61.74,
  D2: 73.42,
  F2s: 92.5,
  G2: 98.0,
  A2: 110.0,
  B2: 123.47,
  C3s: 138.59,
  D3: 146.83,
  E3: 164.81,
  F3s: 185.0,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4s: 277.18,
  D4: 293.66,
  E4: 329.63,
  F4s: 369.99,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5s: 554.37,
  D5: 587.33,
  E5: 659.25,
  F5s: 739.99,
  G5: 783.99,
  A5: 880.0,
} as const;

interface CanonBar {
  bass: number;
  arp: [number, number, number, number]; // 4 eighth/quarter harp-piano arpeggio notes
  leadTheme1: [number, number]; // Iconic quarter-note Canon melody (2 beats per chord)
  leadTheme2: [number, number, number, number]; // Flowing eighth-note variation
  leadTheme3: [number, number, number, number, number, number, number, number]; // Sixteenth-note variation
}

// Pachelbel's Canon in D — 8-bar ground bass: D -> A -> B -> F# -> G -> D -> G -> A
const CANON_BARS: CanonBar[] = [
  {
    bass: N.D2,
    arp: [N.D3, N.A3, N.D4, N.F4s],
    leadTheme1: [N.F5s, N.F5s],
    leadTheme2: [N.D5, N.C5s, N.D5, N.F4s],
    leadTheme3: [N.F5s, N.G5, N.F5s, N.E5, N.D5, N.C5s, N.D5, N.F5s],
  },
  {
    bass: N.A1,
    arp: [N.A2, N.E3, N.A3, N.C4s],
    leadTheme1: [N.E5, N.E5],
    leadTheme2: [N.A4, N.B4, N.C5s, N.E5],
    leadTheme3: [N.E5, N.F5s, N.E5, N.D5, N.C5s, N.B4, N.A4, N.E5],
  },
  {
    bass: N.B1,
    arp: [N.B2, N.F3s, N.B3, N.D4],
    leadTheme1: [N.D5, N.D5],
    leadTheme2: [N.F4s, N.B4, N.D5, N.F5s],
    leadTheme3: [N.D5, N.E5, N.D5, N.C5s, N.B4, N.A4, N.B4, N.D5],
  },
  {
    bass: N.F1s,
    arp: [N.F2s, N.C3s, N.F3s, N.A3],
    leadTheme1: [N.C5s, N.C5s],
    leadTheme2: [N.A4, N.F4s, N.C5s, N.A4],
    leadTheme3: [N.C5s, N.D5, N.C5s, N.B4, N.A4, N.G4, N.F4s, N.A4],
  },
  {
    bass: N.G1,
    arp: [N.G2, N.D3, N.G3, N.B3],
    leadTheme1: [N.B4, N.B4],
    leadTheme2: [N.G4, N.B4, N.D5, N.G5],
    leadTheme3: [N.B4, N.C5s, N.D5, N.B4, N.G4, N.B4, N.D5, N.G5],
  },
  {
    bass: N.D1,
    arp: [N.D3, N.F3s, N.A3, N.D4],
    leadTheme1: [N.A4, N.A4],
    leadTheme2: [N.F4s, N.A4, N.D5, N.F5s],
    leadTheme3: [N.F5s, N.E5, N.D5, N.A4, N.F4s, N.A4, N.D5, N.F5s],
  },
  {
    bass: N.G1,
    arp: [N.G2, N.D3, N.G3, N.B3],
    leadTheme1: [N.B4, N.B4],
    leadTheme2: [N.G4, N.B4, N.D5, N.B4],
    leadTheme3: [N.G5, N.F5s, N.E5, N.D5, N.B4, N.D5, N.G5, N.D5],
  },
  {
    bass: N.A1,
    arp: [N.A2, N.E3, N.A3, N.C4s],
    leadTheme1: [N.C5s, N.C5s],
    leadTheme2: [N.E5, N.C5s, N.A4, N.E5],
    leadTheme3: [N.E5, N.D5, N.C5s, N.B4, N.A4, N.B4, N.C5s, N.E5],
  },
];

// 16th-note tick every 260ms -> 8 ticks per chord (~2.08s per chord, ~16.6s per 8-bar cycle)
const SUB_STEP_MS = 260;
const TARGET_VOLUME = 0.45;

export function MusicPlayer({
  visible,
  shouldAutoPlay,
  snowPaused,
  onToggleSnow,
}: MusicPlayerProps) {
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const dryBusRef = useRef<GainNode | null>(null);
  const wetBusRef = useRef<GainNode | null>(null);
  const schedulerRef = useRef<number | null>(null);
  const tickRef = useRef(0);
  const isPlayingRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);

  const ensureAudioGraph = useCallback(() => {
    if (ctxRef.current) return ctxRef.current;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0, ctx.currentTime);
    masterGain.connect(ctx.destination);

    const dryBus = ctx.createGain();
    dryBus.gain.setValueAtTime(0.7, ctx.currentTime);
    dryBus.connect(masterGain);

    // Lush cathedral-style stereo reverb via dual cross-fed filtered delays
    const wetBus = ctx.createGain();
    wetBus.gain.setValueAtTime(0.45, ctx.currentTime);

    const delayL = ctx.createDelay(1.2);
    const delayR = ctx.createDelay(1.2);
    delayL.delayTime.setValueAtTime(0.32, ctx.currentTime);
    delayR.delayTime.setValueAtTime(0.46, ctx.currentTime);

    const fbL = ctx.createGain();
    const fbR = ctx.createGain();
    fbL.gain.setValueAtTime(0.4, ctx.currentTime);
    fbR.gain.setValueAtTime(0.4, ctx.currentTime);

    const dampL = ctx.createBiquadFilter();
    const dampR = ctx.createBiquadFilter();
    dampL.type = 'lowpass';
    dampR.type = 'lowpass';
    dampL.frequency.setValueAtTime(1850, ctx.currentTime);
    dampR.frequency.setValueAtTime(1650, ctx.currentTime);

    const merger = ctx.createChannelMerger(2);

    wetBus.connect(delayL);
    wetBus.connect(delayR);

    delayL.connect(dampL);
    dampL.connect(fbL);
    fbL.connect(delayR);

    delayR.connect(dampR);
    dampR.connect(fbR);
    fbR.connect(delayL);

    dampL.connect(merger, 0, 0);
    dampR.connect(merger, 0, 1);
    merger.connect(masterGain);

    ctxRef.current = ctx;
    masterGainRef.current = masterGain;
    dryBusRef.current = dryBus;
    wetBusRef.current = wetBus;

    return ctx;
  }, []);

  // Warm cello/string bassline
  const playCelloBass = useCallback((freq: number, durationSec: number) => {
    const ctx = ctxRef.current;
    const dryBus = dryBusRef.current;
    const wetBus = wetBusRef.current;
    if (!ctx || !dryBus || !wetBus) return;

    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now); // Octave warmth

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(340, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.18);
    gain.gain.setValueAtTime(0.14, now + durationSec - 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(dryBus);
    gain.connect(wetBus);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + durationSec + 0.05);
    osc2.stop(now + durationSec + 0.05);
  }, []);

  // Expressive grand piano / harp arpeggio accompaniment
  const playHarpPiano = useCallback((freq: number, velocity: number, durationSec: number) => {
    const ctx = ctxRef.current;
    const dryBus = dryBusRef.current;
    const wetBus = wetBusRef.current;
    if (!ctx || !dryBus || !wetBus) return;

    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2.001, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600 + velocity * 700, now);
    filter.frequency.exponentialRampToValueAtTime(620, now + durationSec);

    const peak = 0.12 * velocity;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(peak * 0.38, now + 0.28);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(dryBus);
    gain.connect(wetBus);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + durationSec + 0.05);
    osc2.stop(now + durationSec + 0.05);
  }, []);

  // Singing violin / music-box bell lead for the iconic Canon in D melody
  const playCanonLead = useCallback((freq: number, durationSec: number, velocity = 0.85) => {
    const ctx = ctxRef.current;
    const dryBus = dryBusRef.current;
    const wetBus = wetBusRef.current;
    if (!ctx || !dryBus || !wetBus) return;

    const now = ctx.currentTime;
    const oscBell = ctx.createOscillator();
    const oscViolin = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    // Music-box bell + soft violin harmonic with gentle vibrato
    oscBell.type = 'sine';
    oscBell.frequency.setValueAtTime(freq, now);

    oscViolin.type = 'triangle';
    oscViolin.frequency.setValueAtTime(freq * 1.0012, now);

    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(5.2, now);
    lfoGain.gain.setValueAtTime(1.8, now);
    lfo.connect(lfoGain);
    lfoGain.connect(oscViolin.frequency);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, now);
    filter.frequency.exponentialRampToValueAtTime(1100, now + durationSec);

    const peak = 0.13 * velocity;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(peak * 0.55, now + durationSec * 0.45);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    oscBell.connect(filter);
    oscViolin.connect(filter);
    filter.connect(gain);
    gain.connect(dryBus);
    gain.connect(wetBus);

    lfo.start(now);
    oscBell.start(now);
    oscViolin.start(now);
    lfo.stop(now + durationSec + 0.05);
    oscBell.stop(now + durationSec + 0.05);
    oscViolin.stop(now + durationSec + 0.05);
  }, []);

  const tickCanon = useCallback(() => {
    if (!isPlayingRef.current) return;

    const tick = tickRef.current;
    const subStep = tick % 8; // 0..7 within one chord bar
    const barIdx = Math.floor(tick / 8) % CANON_BARS.length;
    const cycle = Math.floor(tick / (8 * CANON_BARS.length)) % 3; // 0: iconic theme, 1: 8th variation, 2: 16th variation
    const bar = CANON_BARS[barIdx];

    // 1. Cello bassline on beat 0 of every bar
    if (subStep === 0) {
      playCelloBass(bar.bass, 2.15);
    }

    // 2. Harp / Piano arpeggio on even substeps (0, 2, 4, 6)
    if (subStep % 2 === 0) {
      const arpIdx = subStep / 2;
      playHarpPiano(bar.arp[arpIdx], arpIdx === 0 ? 0.92 : 0.72, 1.35);
    }

    // 3. Canon in D singing melody variations
    if (cycle === 0) {
      // Iconic slow theme: F#5 -> E5 -> D5 -> C#5 -> B4 -> A4 -> B4 -> C#5
      if (subStep === 0) {
        playCanonLead(bar.leadTheme1[0], 1.95, 0.95);
      }
    } else if (cycle === 1) {
      // Flowing 8th-note variation
      if (subStep % 2 === 0) {
        const note = bar.leadTheme2[subStep / 2];
        playCanonLead(note, 0.95, subStep === 0 ? 0.9 : 0.76);
      }
    } else {
      // Sparkling 16th-note variation
      const note = bar.leadTheme3[subStep];
      playCanonLead(note, 0.55, subStep % 2 === 0 ? 0.85 : 0.68);
    }

    tickRef.current = tick + 1;
  }, [playCanonLead, playCelloBass, playHarpPiano]);

  const startPlayback = useCallback(
    (fadeSeconds: number) => {
      const ctx = ensureAudioGraph();
      const masterGain = masterGainRef.current;
      if (!masterGain) return;

      if (ctx.state === 'suspended') {
        void ctx.resume();
      }

      isPlayingRef.current = true;
      setIsPlaying(true);

      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(masterGain.gain.value, now);
      masterGain.gain.linearRampToValueAtTime(TARGET_VOLUME, now + fadeSeconds);

      if (schedulerRef.current !== null) {
        window.clearInterval(schedulerRef.current);
      }
      tickCanon();
      schedulerRef.current = window.setInterval(tickCanon, SUB_STEP_MS);
    },
    [ensureAudioGraph, tickCanon]
  );

  const stopPlayback = useCallback(() => {
    const ctx = ctxRef.current;
    const masterGain = masterGainRef.current;

    isPlayingRef.current = false;
    setIsPlaying(false);

    if (schedulerRef.current !== null) {
      window.clearInterval(schedulerRef.current);
      schedulerRef.current = null;
    }

    if (ctx && masterGain) {
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(masterGain.gain.value, now);
      masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    }
  }, []);

  useEffect(() => {
    if (shouldAutoPlay && !isPlayingRef.current) {
      startPlayback(2.0);
    }
  }, [shouldAutoPlay, startPlayback]);

  useEffect(() => {
    return () => {
      if (schedulerRef.current !== null) {
        window.clearInterval(schedulerRef.current);
      }
      if (ctxRef.current) {
        void ctxRef.current.close();
      }
    };
  }, []);

  if (!visible) return null;

  const toggleMusic = () => {
    if (isPlayingRef.current) {
      stopPlayback();
    } else {
      startPlayback(1.2);
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
      {/* Subtle Snow Pause/Resume Pill */}
      <button
        type="button"
        onClick={onToggleSnow}
        aria-label={snowPaused ? 'Resume falling snow' : 'Pause falling snow'}
        title={snowPaused ? 'Resume snow' : 'Pause snow'}
        className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 shadow-sm ${
          snowPaused
            ? 'border-[#C5A059]/30 bg-white/60 text-[#1C1B18]/45 hover:bg-white/80'
            : 'border-[#C5A059]/60 bg-white/85 text-[#C5A059] hover:bg-white'
        }`}
      >
        <Snowflake className={`h-4 w-4 ${snowPaused ? '' : 'animate-[spin_14s_linear_infinite]'}`} />
      </button>

      {/* Gold-trimmed Rotating Vinyl/Music Disc Button */}
      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Mute Canon in D wedding music' : 'Play Canon in D wedding music'}
        title={isPlaying ? 'Mute Canon in D' : 'Play Canon in D'}
        className="group relative flex h-11 cursor-pointer items-center gap-2.5 rounded-full border border-[#D4AF37]/70 bg-[#0F241D]/92 pr-3.5 pl-1.5 text-[#FAF7F2] shadow-[0_8px_24px_rgba(15,36,29,0.32)] backdrop-blur-md transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
      >
        <motion.div
          animate={{ rotate: isPlaying ? 360 : 0 }}
          transition={
            isPlaying
              ? { repeat: Infinity, duration: 5, ease: 'linear' }
              : { duration: 0.3 }
          }
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/75 bg-gradient-to-br from-[#1C3B30] to-[#091712] text-[#D4AF37]"
        >
          <Disc3 className="h-4 w-4" />
        </motion.div>

        {/* Animated Equalizer Bars */}
        <div className="flex h-4 items-end gap-[2.5px]" aria-hidden="true">
          {[0.45, 0.9, 0.65, 0.8].map((peak, idx) => (
            <motion.span
              key={idx}
              className="w-[2.5px] rounded-full bg-[#D4AF37]"
              animate={
                isPlaying
                  ? {
                      height: ['4px', `${Math.round(peak * 14)}px`, '5px', `${Math.round(peak * 12)}px`],
                    }
                  : { height: '4px' }
              }
              transition={
                isPlaying
                  ? {
                      repeat: Infinity,
                      duration: 0.75 + idx * 0.14,
                      ease: 'easeInOut',
                    }
                  : { duration: 0.25 }
              }
            />
          ))}
        </div>

        {isPlaying ? (
          <Volume2 className="h-3.5 w-3.5 text-[#F3E2A9]" />
        ) : (
          <VolumeX className="h-3.5 w-3.5 text-[#FAF7F2]/60" />
        )}
      </button>
    </div>
  );
}
