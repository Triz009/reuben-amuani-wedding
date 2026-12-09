import { useCallback, useEffect, useImperativeHandle, useRef, useState, forwardRef } from 'react';
import { Pause, Play, SkipForward } from 'lucide-react';

export interface MusicPlayerHandle {
  startWithFade: () => void;
}

interface MusicPlayerProps {
  visible: boolean;
}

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
  step: number;
  freq: number;
  duration: number;
  velocity: number;
}

interface AveMariaBar {
  lh: number[];
  rh: MelodyEvent[];
  rubatoMs?: number;
}

const AVE_MARIA_SCORE: AveMariaBar[] = [
  {
    lh: [P.F3, P.A3, P.C4, P.F4, P.C4, P.A3, P.F3, P.A3, P.C4, P.F4, P.C4, P.A3],
    rh: [{ step: 0, freq: P.A4, duration: 2.2, velocity: 0.75 }],
    rubatoMs: 8,
  },
  {
    lh: [P.F3, P.A3, P.C4, P.F4, P.C4, P.A3, P.F3, P.A3, P.C4, P.F4, P.C4, P.A3],
    rh: [
      { step: 0, freq: P.C5, duration: 1.5, velocity: 0.94 },
      { step: 6, freq: P.Bb4, duration: 0.65, velocity: 0.8 },
      { step: 8, freq: P.A4, duration: 0.65, velocity: 0.82 },
      { step: 10, freq: P.D5, duration: 0.65, velocity: 0.9 },
    ],
    rubatoMs: 6,
  },
  {
    lh: [P.F3, P.Bb3, P.D4, P.G4, P.D4, P.Bb3, P.E3, P.Bb3, P.C4, P.G4, P.C4, P.Bb3],
    rh: [
      { step: 0, freq: P.C5, duration: 1.15, velocity: 0.9 },
      { step: 4, freq: P.Bb4, duration: 0.55, velocity: 0.78 },
      { step: 6, freq: P.A4, duration: 0.55, velocity: 0.8 },
      { step: 8, freq: P.G4, duration: 0.55, velocity: 0.77 },
      { step: 10, freq: P.A4, duration: 0.5, velocity: 0.79 },
      { step: 11, freq: P.Bb4, duration: 0.5, velocity: 0.81 },
    ],
    rubatoMs: 10,
  },
  {
    lh: [P.C3, P.G3, P.Bb3, P.E4, P.Bb3, P.G3, P.F3, P.A3, P.C4, P.F4, P.C4, P.A3],
    rh: [
      { step: 0, freq: P.G4, duration: 1.15, velocity: 0.82 },
      { step: 6, freq: P.F4, duration: 1.9, velocity: 0.86 },
    ],
    rubatoMs: 14,
  },
  {
    lh: [P.F3, P.A3, P.C4, P.F4, P.C4, P.A3, P.D3, P.A3, P.D4, P.F4, P.D4, P.A3],
    rh: [
      { step: 0, freq: P.A4, duration: 1.4, velocity: 0.88 },
      { step: 6, freq: P.G4, duration: 0.6, velocity: 0.78 },
      { step: 8, freq: P.F4, duration: 0.6, velocity: 0.8 },
      { step: 10, freq: P.C5, duration: 0.7, velocity: 0.9 },
    ],
    rubatoMs: 6,
  },
  {
    lh: [P.Bb2, P.F3, P.Bb3, P.D4, P.Bb3, P.F3, P.C3, P.G3, P.Bb3, P.E4, P.Bb3, P.G3],
    rh: [
      { step: 0, freq: P.A4, duration: 1.05, velocity: 0.86 },
      { step: 4, freq: P.G4, duration: 0.55, velocity: 0.78 },
      { step: 6, freq: P.F4, duration: 0.55, velocity: 0.76 },
      { step: 8, freq: P.E4, duration: 0.55, velocity: 0.74 },
      { step: 10, freq: P.G4, duration: 0.6, velocity: 0.8 },
    ],
    rubatoMs: 10,
  },
  {
    lh: [P.F3, P.A3, P.C4, P.F4, P.C4, P.A3, P.C3, P.G3, P.Bb3, P.E4, P.Bb3, P.G3],
    rh: [
      { step: 0, freq: P.C5, duration: 1.2, velocity: 0.92 },
      { step: 4, freq: P.D5, duration: 0.6, velocity: 0.88 },
      { step: 6, freq: P.C5, duration: 0.6, velocity: 0.84 },
      { step: 8, freq: P.Bb4, duration: 0.6, velocity: 0.8 },
      { step: 10, freq: P.A4, duration: 0.65, velocity: 0.78 },
    ],
    rubatoMs: 12,
  },
  {
    lh: [P.F3, P.Bb3, P.D4, P.E4, P.Bb3, P.G3, P.F3, P.A3, P.C4, P.F4, P.C4, P.A3],
    rh: [
      { step: 0, freq: P.G4, duration: 0.65, velocity: 0.78 },
      { step: 2, freq: P.A4, duration: 0.65, velocity: 0.8 },
      { step: 4, freq: P.Bb4, duration: 0.7, velocity: 0.82 },
      { step: 6, freq: P.G4, duration: 0.75, velocity: 0.76 },
      { step: 8, freq: P.F4, duration: 2.2, velocity: 0.88 },
    ],
    rubatoMs: 18,
  },
];

const BASE_TRIPLET_MS = 185;
const TARGET_VOLUME = 0.55;

export const MusicPlayer = forwardRef<MusicPlayerHandle, MusicPlayerProps>(
  function MusicPlayer({ visible }, ref) {
    const ctxRef = useRef<AudioContext | null>(null);
    const masterGainRef = useRef<GainNode | null>(null);
    const dryBusRef = useRef<GainNode | null>(null);
    const wetBusRef = useRef<GainNode | null>(null);
    const timerRef = useRef<number | null>(null);
    const stepCounterRef = useRef(0);
    const aveMariaLoopsRef = useRef(0);
    const isPlayingRef = useRef(false);
    const trackRef = useRef<'ave-maria' | 'song'>('ave-maria');
    const audioElRef = useRef<HTMLAudioElement | null>(null);

    const [isPlaying, setIsPlaying] = useState(false);
    const [track, setTrack] = useState<'ave-maria' | 'song'>('ave-maria');

    const ensureAudioGraph = useCallback(() => {
      if (ctxRef.current) return ctxRef.current;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();

      // Gentle dynamics compressor prevents clipping on mobile phone speakers
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-16, ctx.currentTime);
      compressor.knee.setValueAtTime(18, ctx.currentTime);
      compressor.ratio.setValueAtTime(3, ctx.currentTime);
      compressor.attack.setValueAtTime(0.01, ctx.currentTime);
      compressor.release.setValueAtTime(0.2, ctx.currentTime);

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0, ctx.currentTime);

      compressor.connect(masterGain);
      masterGain.connect(ctx.destination);

      const dryBus = ctx.createGain();
      dryBus.gain.setValueAtTime(0.84, ctx.currentTime);
      dryBus.connect(compressor);

      // Crystal-clear noiseless stereo acoustic delay (no white-noise hiss)
      const wetBus = ctx.createGain();
      wetBus.gain.setValueAtTime(0.24, ctx.currentTime);

      const delayL = ctx.createDelay(1.0);
      const delayR = ctx.createDelay(1.0);
      delayL.delayTime.setValueAtTime(0.18, ctx.currentTime);
      delayR.delayTime.setValueAtTime(0.27, ctx.currentTime);

      const fbL = ctx.createGain();
      const fbR = ctx.createGain();
      fbL.gain.setValueAtTime(0.22, ctx.currentTime);
      fbR.gain.setValueAtTime(0.22, ctx.currentTime);

      const dampL = ctx.createBiquadFilter();
      const dampR = ctx.createBiquadFilter();
      dampL.type = 'lowpass';
      dampR.type = 'lowpass';
      dampL.frequency.setValueAtTime(3200, ctx.currentTime);
      dampR.frequency.setValueAtTime(2900, ctx.currentTime);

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
      merger.connect(compressor);

      ctxRef.current = ctx;
      masterGainRef.current = masterGain;
      dryBusRef.current = dryBus;
      wetBusRef.current = wetBus;

      return ctx;
    }, []);

    // Pure additive Grand Piano synthesis: clean sine harmonics, crisp hammer strike, clear presence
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
        const osc4 = ctx.createOscillator();

        const g1 = ctx.createGain();
        const g2 = ctx.createGain();
        const g3 = ctx.createGain();
        const g4 = ctx.createGain();

        const filter = ctx.createBiquadFilter();
        const envGain = ctx.createGain();

        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(freq, now);
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(freq * 2.0004, now);
        osc3.type = 'sine';
        osc3.frequency.setValueAtTime(freq * 3.0008, now);
        osc4.type = 'sine';
        osc4.frequency.setValueAtTime(freq * 4.0012, now);

        g1.gain.setValueAtTime(0.7, now);
        g2.gain.setValueAtTime(0.22 * velocity, now);
        g3.gain.setValueAtTime(0.06 * velocity, now);
        g4.gain.setValueAtTime(0.02 * velocity, now);

        // Bright, crystal-clear low-pass contour that stays open enough for phone speakers
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2400 + velocity * 1400, now);
        filter.frequency.exponentialRampToValueAtTime(1350, now + Math.min(durationSec, 1.5));

        envGain.gain.setValueAtTime(0.0001, now);
        envGain.gain.linearRampToValueAtTime(peakGain, now + 0.01);
        envGain.gain.exponentialRampToValueAtTime(peakGain * 0.42, now + 0.24);
        envGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

        osc1.connect(g1);
        osc2.connect(g2);
        osc3.connect(g3);
        osc4.connect(g4);
        g1.connect(filter);
        g2.connect(filter);
        g3.connect(filter);
        g4.connect(filter);
        filter.connect(envGain);

        envGain.connect(dryBus);
        envGain.connect(wetBus);

        const stopAt = now + durationSec + 0.05;
        osc1.start(now);
        osc2.start(now);
        osc3.start(now);
        osc4.start(now);
        osc1.stop(stopAt);
        osc2.stop(stopAt);
        osc3.stop(stopAt);
        osc4.stop(stopAt);
      },
      []
    );

    const scheduleNextStep = useCallback(() => {
      if (!isPlayingRef.current) return;

      const totalStep = stepCounterRef.current;
      const barIdx = Math.floor(totalStep / 12) % AVE_MARIA_SCORE.length;
      const subStep = totalStep % 12;
      const bar = AVE_MARIA_SCORE[barIdx];

      const lhFreq = bar.lh[subStep];
      const lhAccent = subStep === 0 || subStep === 6 ? 1.0 : 0.78;
      playGrandPianoNote(lhFreq, 0.065 * lhAccent, 1.45, 0.6 * lhAccent);

      for (let i = 0; i < bar.rh.length; i++) {
        const m = bar.rh[i];
        if (m.step === subStep) {
          playGrandPianoNote(m.freq, 0.17 * m.velocity, m.duration, m.velocity);
        }
      }

      const nextStep = (totalStep + 1) % (AVE_MARIA_SCORE.length * 12);
      stepCounterRef.current = nextStep;

      if (nextStep === 0) {
        aveMariaLoopsRef.current += 1;
        if (aveMariaLoopsRef.current >= 2 && audioElRef.current) {
          aveMariaLoopsRef.current = 0;
          trackRef.current = 'song';
          setTrack('song');
          const audioEl = audioElRef.current;
          audioEl.currentTime = 0;
          audioEl.volume = 0.85;
          void audioEl.play().catch(() => {
            // If browser blocks background switch, stay on Ave Maria
            trackRef.current = 'ave-maria';
            setTrack('ave-maria');
          });
          if (trackRef.current === 'song') {
            return;
          }
        }
      }

      const rubato = subStep >= 8 ? (bar.rubatoMs ?? 0) : 0;
      timerRef.current = window.setTimeout(scheduleNextStep, BASE_TRIPLET_MS + rubato);
    }, [playGrandPianoNote]);

    const startPlayback = useCallback(
      (fadeSeconds: number, targetTrack?: 'ave-maria' | 'song') => {
        const activeTrack = targetTrack ?? trackRef.current;
        trackRef.current = activeTrack;
        setTrack(activeTrack);

        if (timerRef.current !== null) {
          window.clearTimeout(timerRef.current);
          timerRef.current = null;
        }

        isPlayingRef.current = true;
        setIsPlaying(true);

        if (activeTrack === 'song') {
          const ctx = ctxRef.current;
          const masterGain = masterGainRef.current;
          if (ctx && masterGain) {
            const now = ctx.currentTime;
            masterGain.gain.cancelScheduledValues(now);
            masterGain.gain.setValueAtTime(0.0001, now);
          }
          const audioEl = audioElRef.current;
          if (audioEl) {
            audioEl.volume = 0.85;
            void audioEl.play().catch(() => {
              // Fallback to Ave Maria if audio element cannot play
              trackRef.current = 'ave-maria';
              setTrack('ave-maria');
              startPlayback(fadeSeconds, 'ave-maria');
            });
          }
          return;
        }

        if (audioElRef.current && !audioElRef.current.paused) {
          audioElRef.current.pause();
        }

        const ctx = ensureAudioGraph();
        const masterGain = masterGainRef.current;
        if (!masterGain) return;

        if (ctx.state === 'suspended') {
          void ctx.resume();
        }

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

      if (audioElRef.current && !audioElRef.current.paused) {
        audioElRef.current.pause();
      }

      if (ctx && masterGain) {
        const now = ctx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setValueAtTime(masterGain.gain.value, now);
        masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
      }
    }, []);

    useImperativeHandle(
      ref,
      () => ({
        startWithFade: () => {
          if (!isPlayingRef.current) {
            startPlayback(2.0);
          }
        },
      }),
      [startPlayback]
    );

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

    const switchTrack = () => {
      const nextTrack: 'ave-maria' | 'song' = trackRef.current === 'ave-maria' ? 'song' : 'ave-maria';
      aveMariaLoopsRef.current = 0;
      if (nextTrack === 'song' && audioElRef.current) {
        audioElRef.current.currentTime = 0;
      }
      startPlayback(0.8, nextTrack);
    };

    return (
      <>
        <audio
          ref={audioElRef}
          src="./wedding-song.mp3"
          preload="auto"
          playsInline
          onEnded={() => {
            if (isPlayingRef.current) {
              aveMariaLoopsRef.current = 0;
              startPlayback(1.2, 'ave-maria');
            }
          }}
        />
        <div className="fixed top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] z-50 flex items-center gap-1.5 rounded-full border border-[#D4AF37]/80 bg-[#0F241D]/95 p-1 text-[#F3E2A9] shadow-[0_6px_18px_rgba(15,36,29,0.3)]">
          <button
            type="button"
            onClick={toggleMusic}
            aria-label="Toggle music"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={switchTrack}
            title={track === 'ave-maria' ? 'Switch to Wedding Song (Track II)' : 'Switch to Ave Maria Piano (Track I)'}
            aria-label="Switch music track"
            className="flex h-8 cursor-pointer items-center gap-1 rounded-full border border-[#D4AF37]/35 bg-[#16342A] px-2.5 text-[10px] font-semibold tracking-wider text-[#F3E2A9] uppercase transition-colors hover:bg-[#1E4638]"
          >
            <span>{track === 'ave-maria' ? 'I' : 'II'}</span>
            <SkipForward className="h-3 w-3" />
          </button>
        </div>
      </>
    );
  }
);
