import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Disc3, Snowflake, Volume2, VolumeX } from 'lucide-react';

interface MusicPlayerProps {
  visible: boolean;
  shouldAutoPlay: boolean;
  snowPaused: boolean;
  onToggleSnow: () => void;
}

// Note frequencies in Hz (F Major / C Major)
const P = {
  Bb2: 116.54,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
} as const;

interface MelodyEvent {
  step: number; // 0..11 within a 12-substep (6/8 + 6/8) bar
  freq: number;
  duration: number; // seconds
  velocity: number;
}

interface AveMariaBar {
  lh: number[]; // 12 flowing sixteenth-note triplet accompaniment notes
  rh: MelodyEvent[];
  rubatoMs?: number; // subtle expressive tempo breathing
}

// Franz Schubert — "Ave Maria" (Op. 52, No. 6) in F Major, Andante (~56 BPM, 6/8)
const AVE_MARIA_SCORE: AveMariaBar[] = [
  // Intro / Bar 1: F Major rolling prelude
  {
    lh: [P.F3, P.A3, P.C4, P.F4, P.C4, P.A3, P.F3, P.A3, P.C4, P.F4, P.C4, P.A3],
    rh: [{ step: 0, freq: P.A4, duration: 2.2, velocity: 0.7 }],
    rubatoMs: 8,
  },
  // Bar 2: F Major — "A - ve Ma - ri - a" (C5 held -> Bb4 - A4 - D5 - C5)
  {
    lh: [P.F3, P.A3, P.C4, P.F4, P.C4, P.A3, P.F3, P.A3, P.C4, P.F4, P.C4, P.A3],
    rh: [
      { step: 0, freq: P.C5, duration: 1.5, velocity: 0.92 },
      { step: 6, freq: P.Bb4, duration: 0.65, velocity: 0.78 },
      { step: 8, freq: P.A4, duration: 0.65, velocity: 0.8 },
      { step: 10, freq: P.D5, duration: 0.65, velocity: 0.88 },
    ],
    rubatoMs: 6,
  },
  // Bar 3: Gm7/F -> C7/E — "C5 -> Bb4 - A4 - G4 - A4 - Bb4 - G4"
  {
    lh: [P.F3, P.Bb3, P.D4, P.G4, P.D4, P.Bb3, P.E3, P.Bb3, P.C4, P.G4, P.C4, P.Bb3],
    rh: [
      { step: 0, freq: P.C5, duration: 1.15, velocity: 0.88 },
      { step: 4, freq: P.Bb4, duration: 0.55, velocity: 0.76 },
      { step: 6, freq: P.A4, duration: 0.55, velocity: 0.78 },
      { step: 8, freq: P.G4, duration: 0.55, velocity: 0.75 },
      { step: 10, freq: P.A4, duration: 0.5, velocity: 0.77 },
      { step: 11, freq: P.Bb4, duration: 0.5, velocity: 0.79 },
    ],
    rubatoMs: 10,
  },
  // Bar 4: C7 -> F — "G4 -> F4" gentle phrase resolution
  {
    lh: [P.C3, P.G3, P.Bb3, P.E4, P.Bb3, P.G3, P.F3, P.A3, P.C4, P.F4, P.C4, P.A3],
    rh: [
      { step: 0, freq: P.G4, duration: 1.15, velocity: 0.8 },
      { step: 6, freq: P.F4, duration: 1.9, velocity: 0.84 },
    ],
    rubatoMs: 14,
  },
  // Bar 5: F Major — Second phrase ("A4 held -> G4 - F4 - C5 - A4")
  {
    lh: [P.F3, P.A3, P.C4, P.F4, P.C4, P.A3, P.D3, P.A3, P.D4, P.F4, P.D4, P.A3],
    rh: [
      { step: 0, freq: P.A4, duration: 1.4, velocity: 0.86 },
      { step: 6, freq: P.G4, duration: 0.6, velocity: 0.76 },
      { step: 8, freq: P.F4, duration: 0.6, velocity: 0.78 },
      { step: 10, freq: P.C5, duration: 0.7, velocity: 0.88 },
    ],
    rubatoMs: 6,
  },
  // Bar 6: Bb -> C7 — "A4 -> G4 - F4 - E4 - G4 - C5 - Bb4"
  {
    lh: [P.Bb2, P.F3, P.Bb3, P.D4, P.Bb3, P.F3, P.C3, P.G3, P.Bb3, P.E4, P.Bb3, P.G3],
    rh: [
      { step: 0, freq: P.A4, duration: 1.05, velocity: 0.84 },
      { step: 4, freq: P.G4, duration: 0.55, velocity: 0.76 },
      { step: 6, freq: P.F4, duration: 0.55, velocity: 0.74 },
      { step: 8, freq: P.E4, duration: 0.55, velocity: 0.72 },
      { step: 10, freq: P.G4, duration: 0.6, velocity: 0.78 },
    ],
    rubatoMs: 10,
  },
  // Bar 7: F -> Bb -> C7 — "C5 -> D5 - C5 - Bb4 - A4 - G4"
  {
    lh: [P.F3, P.A3, P.C4, P.F4, P.C4, P.A3, P.C3, P.G3, P.Bb3, P.E4, P.Bb3, P.G3],
    rh: [
      { step: 0, freq: P.C5, duration: 1.2, velocity: 0.9 },
      { step: 4, freq: P.D5, duration: 0.6, velocity: 0.86 },
      { step: 6, freq: P.C5, duration: 0.6, velocity: 0.82 },
      { step: 8, freq: P.Bb4, duration: 0.6, velocity: 0.78 },
      { step: 10, freq: P.A4, duration: 0.65, velocity: 0.76 },
    ],
    rubatoMs: 12,
  },
  // Bar 8: Gm7 -> C7 -> F — Warm cadence ("G4 - A4 - Bb4 - G4 - F4")
  {
    lh: [P.F3, P.Bb3, P.D4, P.E4, P.Bb3, P.G3, P.F3, P.A3, P.C4, P.F4, P.C4, P.A3],
    rh: [
      { step: 0, freq: P.G4, duration: 0.65, velocity: 0.76 },
      { step: 2, freq: P.A4, duration: 0.65, velocity: 0.78 },
      { step: 4, freq: P.Bb4, duration: 0.7, velocity: 0.8 },
      { step: 6, freq: P.G4, duration: 0.75, velocity: 0.74 },
      { step: 8, freq: P.F4, duration: 2.2, velocity: 0.85 },
    ],
    rubatoMs: 18,
  },
];

const BASE_TRIPLET_MS = 185; // ~54-56 BPM Andante 6/8
const TARGET_VOLUME = 0.45;

function createCathedralImpulse(ctx: AudioContext, durationSec = 2.4, decay = 2.6): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const impulse = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const env = Math.pow(1 - t, decay);
      const white = Math.random() * 2 - 1;
      // Warm low-pass smoothing on hall tail
      lp = lp * 0.76 + white * 0.24;
      data[i] = lp * env;
    }
  }
  return impulse;
}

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
  const timerRef = useRef<number | null>(null);
  const stepCounterRef = useRef(0);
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
    dryBus.gain.setValueAtTime(0.74, ctx.currentTime);
    dryBus.connect(masterGain);

    // Stereo cathedral hall convolution reverb
    const wetBus = ctx.createGain();
    wetBus.gain.setValueAtTime(0.38, ctx.currentTime);

    const convolver = ctx.createConvolver();
    convolver.buffer = createCathedralImpulse(ctx, 2.4, 2.6);

    const wetFilter = ctx.createBiquadFilter();
    wetFilter.type = 'lowpass';
    wetFilter.frequency.setValueAtTime(2200, ctx.currentTime);

    wetBus.connect(convolver);
    convolver.connect(wetFilter);
    wetFilter.connect(masterGain);

    ctxRef.current = ctx;
    masterGainRef.current = masterGain;
    dryBusRef.current = dryBus;
    wetBusRef.current = wetBus;

    return ctx;
  }, []);

  // Warm Grand Piano Voice: fundamental + soft 2nd/3rd harmonics + velocity-sensitive low-pass
  const playGrandPianoNote = useCallback(
    (freq: number, peakGain: number, durationSec: number, velocity = 0.8) => {
      const ctx = ctxRef.current;
      const dryBus = dryBusRef.current;
      const wetBus = wetBusRef.current;
      if (!ctx || !dryBus || !wetBus) return;

      const now = ctx.currentTime;

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const osc3 = ctx.createOscillator();

      const g1 = ctx.createGain();
      const g2 = ctx.createGain();
      const g3 = ctx.createGain();

      const filter = ctx.createBiquadFilter();
      const envGain = ctx.createGain();

      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, now);

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 2.0006, now);

      osc3.type = 'sine';
      osc3.frequency.setValueAtTime(freq * 3.0012, now);

      g1.gain.setValueAtTime(0.72, now);
      g2.gain.setValueAtTime(0.22 * velocity, now);
      g3.gain.setValueAtTime(0.06 * velocity, now);

      // Velocity-sensitive low-pass filter envelope (warm felt-hammer strike -> mellow decay)
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1150 + velocity * 1450, now);
      filter.frequency.exponentialRampToValueAtTime(420, now + Math.min(durationSec, 1.8));

      // Gentle hammer attack + sustain-pedal decay
      envGain.gain.setValueAtTime(0.0001, now);
      envGain.gain.linearRampToValueAtTime(peakGain, now + 0.016);
      envGain.gain.exponentialRampToValueAtTime(peakGain * 0.45, now + 0.28);
      envGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      osc1.connect(g1);
      osc2.connect(g2);
      osc3.connect(g3);
      g1.connect(filter);
      g2.connect(filter);
      g3.connect(filter);
      filter.connect(envGain);

      envGain.connect(dryBus);
      envGain.connect(wetBus);

      const stopAt = now + durationSec + 0.05;
      osc1.start(now);
      osc2.start(now);
      osc3.start(now);
      osc1.stop(stopAt);
      osc2.stop(stopAt);
      osc3.stop(stopAt);
    },
    []
  );

  const scheduleNextStep = useCallback(() => {
    if (!isPlayingRef.current) return;

    const totalStep = stepCounterRef.current;
    const barIdx = Math.floor(totalStep / 12) % AVE_MARIA_SCORE.length;
    const subStep = totalStep % 12;
    const bar = AVE_MARIA_SCORE[barIdx];

    // Left-hand rolling arpeggio accompaniment (gain ~0.07)
    const lhFreq = bar.lh[subStep];
    const lhAccent = subStep === 0 || subStep === 6 ? 1.0 : 0.78;
    playGrandPianoNote(lhFreq, 0.07 * lhAccent, 1.45, 0.55 * lhAccent);

    // Right-hand singing Ave Maria melody (gain ~0.16)
    for (let i = 0; i < bar.rh.length; i++) {
      const m = bar.rh[i];
      if (m.step === subStep) {
        playGrandPianoNote(m.freq, 0.16 * m.velocity, m.duration, m.velocity);
      }
    }

    stepCounterRef.current = (totalStep + 1) % (AVE_MARIA_SCORE.length * 12);

    // Subtle rubato expression on phrase endings
    const rubato = subStep >= 8 ? (bar.rubatoMs ?? 0) : 0;
    timerRef.current = window.setTimeout(scheduleNextStep, BASE_TRIPLET_MS + rubato);
  }, [playGrandPianoNote]);

  const startPlayback = useCallback(
    (fadeSeconds: number) => {
      const ctx = ensureAudioGraph();
      const masterGain = masterGainRef.current;
      if (!masterGain) return;

      if (ctx.state === 'suspended') {
        void ctx.resume();
      }

      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      isPlayingRef.current = true;
      setIsPlaying(true);

      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(masterGain.gain.value, now);
      masterGain.gain.linearRampToValueAtTime(TARGET_VOLUME, now + fadeSeconds);

      scheduleNextStep();
    },
    [ensureAudioGraph, scheduleNextStep]
  );

  const stopPlayback = useCallback(() => {
    const ctx = ctxRef.current;
    const masterGain = masterGainRef.current;

    isPlayingRef.current = false;
    setIsPlaying(false);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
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
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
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
        className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border shadow-sm transition-transform duration-200 hover:scale-105 ${
          snowPaused
            ? 'border-[#C5A059]/40 bg-[#FAF6EE] text-[#1C1B18]/45 hover:bg-white'
            : 'border-[#C5A059]/70 bg-[#FFFDF9] text-[#C5A059] hover:bg-white'
        }`}
      >
        <Snowflake className={`h-4 w-4 ${snowPaused ? '' : 'animate-[spin_14s_linear_infinite]'}`} />
      </button>

      {/* Gold-trimmed Rotating Vinyl/Music Disc Button */}
      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Mute Ave Maria · Piano' : 'Play Ave Maria · Piano'}
        title="Ave Maria · Piano"
        className="group relative flex h-11 cursor-pointer items-center gap-2.5 rounded-full border border-[#D4AF37]/70 bg-[#0F241D]/95 pr-3.5 pl-1.5 text-[#FAF7F2] shadow-[0_6px_18px_rgba(15,36,29,0.28)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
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

        <span className="hidden text-[10px] font-semibold tracking-wider text-[#F3E2A9] uppercase sm:inline">
          Ave Maria · Piano
        </span>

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
