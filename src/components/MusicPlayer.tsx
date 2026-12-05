import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Disc3, Snowflake, Volume2, VolumeX } from 'lucide-react';

interface MusicPlayerProps {
  visible: boolean;
  shouldAutoPlay: boolean;
  snowPaused: boolean;
  onToggleSnow: () => void;
}

interface ChordDef {
  bass: number;
  pad: number[];
  arp: number[];
}

// Romantic progression in F Major / D Minor: Fmaj7 -> C/E -> Dm7 -> Bbmaj7
const PROGRESSION: ChordDef[] = [
  {
    // Fmaj7: F3, A3, C4, E4, A4, C5
    bass: 174.61,
    pad: [174.61, 220.0, 261.63, 329.63],
    arp: [261.63, 329.63, 349.23, 440.0, 523.25, 440.0, 329.63, 349.23],
  },
  {
    // C/E: E3, G3, C4, E4, G4, B4/C5
    bass: 164.81,
    pad: [164.81, 196.0, 261.63, 329.63],
    arp: [261.63, 329.63, 392.0, 523.25, 493.88, 392.0, 329.63, 261.63],
  },
  {
    // Dm7: D3, A3, C4, F4, A4, C5
    bass: 146.83,
    pad: [146.83, 220.0, 261.63, 349.23],
    arp: [220.0, 261.63, 349.23, 440.0, 523.25, 440.0, 349.23, 261.63],
  },
  {
    // Bbmaj7: Bb2, F3, A3, D4, F4, A4
    bass: 116.54,
    pad: [174.61, 220.0, 293.66, 349.23],
    arp: [174.61, 220.0, 293.66, 349.23, 440.0, 349.23, 293.66, 220.0],
  },
];

const NOTE_INTERVAL_MS = 520; // ~115 BPM eighth-note felt arpeggio (~4.16s per bar)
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
  const stepIndexRef = useRef(0);
  const isPlayingRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);

  const ensureAudioGraph = useCallback(() => {
    if (ctxRef.current) return ctxRef.current;

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0, ctx.currentTime);
    masterGain.connect(ctx.destination);

    // Warm dry bus
    const dryBus = ctx.createGain();
    dryBus.gain.setValueAtTime(0.72, ctx.currentTime);
    dryBus.connect(masterGain);

    // Lush stereo delay/reverb network
    const wetBus = ctx.createGain();
    wetBus.gain.setValueAtTime(0.38, ctx.currentTime);

    const delayL = ctx.createDelay(1.0);
    const delayR = ctx.createDelay(1.0);
    delayL.delayTime.setValueAtTime(0.34, ctx.currentTime);
    delayR.delayTime.setValueAtTime(0.47, ctx.currentTime);

    const feedbackL = ctx.createGain();
    const feedbackR = ctx.createGain();
    feedbackL.gain.setValueAtTime(0.36, ctx.currentTime);
    feedbackR.gain.setValueAtTime(0.36, ctx.currentTime);

    const dampL = ctx.createBiquadFilter();
    const dampR = ctx.createBiquadFilter();
    dampL.type = 'lowpass';
    dampR.type = 'lowpass';
    dampL.frequency.setValueAtTime(1600, ctx.currentTime);
    dampR.frequency.setValueAtTime(1400, ctx.currentTime);

    const merger = ctx.createChannelMerger(2);

    wetBus.connect(delayL);
    wetBus.connect(delayR);

    delayL.connect(dampL);
    dampL.connect(feedbackL);
    feedbackL.connect(delayR);

    delayR.connect(dampR);
    dampR.connect(feedbackR);
    feedbackR.connect(delayL);

    dampL.connect(merger, 0, 0);
    dampR.connect(merger, 0, 1);
    merger.connect(masterGain);

    ctxRef.current = ctx;
    masterGainRef.current = masterGain;
    dryBusRef.current = dryBus;
    wetBusRef.current = wetBus;

    return ctx;
  }, []);

  const playFeltPianoNote = useCallback((freq: number, velocity: number, durationSec: number) => {
    const ctx = ctxRef.current;
    const dryBus = dryBusRef.current;
    const wetBus = wetBusRef.current;
    if (!ctx || !dryBus || !wetBus) return;

    const now = ctx.currentTime;
    const oscMain = ctx.createOscillator();
    const oscWarm = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const noteGain = ctx.createGain();

    // Felt piano timbre: soft triangle + subtle detuned sine octave/unison
    oscMain.type = 'triangle';
    oscMain.frequency.setValueAtTime(freq, now);

    oscWarm.type = 'sine';
    oscWarm.frequency.setValueAtTime(freq * 1.0015, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1250 + velocity * 700, now);
    filter.frequency.exponentialRampToValueAtTime(520, now + durationSec);

    const peak = 0.16 * velocity;
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(peak, now + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(peak * 0.42, now + 0.35);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    oscMain.connect(filter);
    oscWarm.connect(filter);
    filter.connect(noteGain);

    noteGain.connect(dryBus);
    noteGain.connect(wetBus);

    oscMain.start(now);
    oscWarm.start(now);
    oscMain.stop(now + durationSec + 0.05);
    oscWarm.stop(now + durationSec + 0.05);
  }, []);

  const playStringPadChord = useCallback((freqs: number[], durationSec: number) => {
    const ctx = ctxRef.current;
    const dryBus = dryBusRef.current;
    const wetBus = wetBusRef.current;
    if (!ctx || !dryBus || !wetBus) return;

    const now = ctx.currentTime;
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.setValueAtTime(680, now);

    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, now);
    padGain.gain.linearRampToValueAtTime(0.045, now + 1.1);
    padGain.gain.setValueAtTime(0.045, now + durationSec - 1.2);
    padGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    padFilter.connect(padGain);
    padGain.connect(dryBus);
    padGain.connect(wetBus);

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f * (idx % 2 === 0 ? 0.999 : 1.001), now);
      osc.connect(padFilter);
      osc.start(now);
      osc.stop(now + durationSec + 0.05);
    });
  }, []);

  const tickMelody = useCallback(() => {
    if (!isPlayingRef.current) return;
    const step = stepIndexRef.current;
    const chordIdx = Math.floor(step / 8) % PROGRESSION.length;
    const noteIdx = step % 8;
    const chord = PROGRESSION[chordIdx];

    if (noteIdx === 0) {
      // Root bass note + lush string pad at the start of each bar
      playFeltPianoNote(chord.bass, 0.85, 3.8);
      playStringPadChord(chord.pad, 4.2);
    }

    // Velocity-varied felt piano arpeggio
    const velocity = noteIdx === 0 ? 0.9 : noteIdx === 4 ? 0.82 : 0.56 + (noteIdx % 3) * 0.08;
    playFeltPianoNote(chord.arp[noteIdx], velocity, 2.3);

    stepIndexRef.current = (step + 1) % (PROGRESSION.length * 8);
  }, [playFeltPianoNote, playStringPadChord]);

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
      tickMelody();
      schedulerRef.current = window.setInterval(tickMelody, NOTE_INTERVAL_MS);
    },
    [ensureAudioGraph, tickMelody]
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
            : 'border-[#C5A059]/50 bg-white/80 text-[#C5A059] hover:bg-white'
        }`}
      >
        <Snowflake className={`h-4 w-4 ${snowPaused ? '' : 'animate-[spin_14s_linear_infinite]'}`} />
      </button>

      {/* Gold-trimmed Rotating Vinyl/Music Disc Button */}
      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
        title={isPlaying ? 'Mute music' : 'Play music'}
        className="group relative flex h-11 cursor-pointer items-center gap-2.5 rounded-full border border-[#D4AF37]/60 bg-[#0F241D]/90 pr-3.5 pl-1.5 text-[#FAF7F2] shadow-[0_8px_24px_rgba(15,36,29,0.28)] backdrop-blur-md transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
      >
        <motion.div
          animate={{ rotate: isPlaying ? 360 : 0 }}
          transition={
            isPlaying
              ? { repeat: Infinity, duration: 5, ease: 'linear' }
              : { duration: 0.3 }
          }
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/70 bg-gradient-to-br from-[#1C3B30] to-[#091712] text-[#D4AF37]"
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
