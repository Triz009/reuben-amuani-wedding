import { useCallback, useEffect, useImperativeHandle, useRef, useState, forwardRef } from 'react';
import { Pause, Play } from 'lucide-react';

export interface MusicPlayerHandle {
  startWithFade: () => void;
}

interface MusicPlayerProps {
  visible: boolean;
}

const TARGET_VOLUME = 0.72;

export const MusicPlayer = forwardRef<MusicPlayerHandle, MusicPlayerProps>(
  function MusicPlayer({ visible }, ref) {
    const audioElRef = useRef<HTMLAudioElement | null>(null);
    const fadeTimerRef = useRef<number | null>(null);
    const isPlayingRef = useRef(false);

    const [isPlaying, setIsPlaying] = useState(false);

    const clearFade = useCallback(() => {
      if (fadeTimerRef.current !== null) {
        window.clearInterval(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
    }, []);

    const startPlayback = useCallback(
      (fadeMs: number) => {
        const audio = audioElRef.current;
        if (!audio) return;

        clearFade();
        audio.volume = 0.05;

        const playPromise = audio.play();
        isPlayingRef.current = true;
        setIsPlaying(true);

        if (playPromise !== undefined) {
          playPromise.catch(() => {
            isPlayingRef.current = false;
            setIsPlaying(false);
          });
        }

        const steps = 20;
        const intervalMs = Math.max(25, Math.round(fadeMs / steps));
        let step = 0;
        fadeTimerRef.current = window.setInterval(() => {
          step += 1;
          if (!audioElRef.current) {
            clearFade();
            return;
          }
          const nextVol = Math.min(TARGET_VOLUME, 0.05 + ((TARGET_VOLUME - 0.05) * step) / steps);
          audioElRef.current.volume = nextVol;
          if (step >= steps) {
            clearFade();
          }
        }, intervalMs);
      },
      [clearFade]
    );

    const stopPlayback = useCallback(() => {
      clearFade();
      isPlayingRef.current = false;
      setIsPlaying(false);
      if (audioElRef.current && !audioElRef.current.paused) {
        audioElRef.current.pause();
      }
    }, [clearFade]);

    useImperativeHandle(
      ref,
      () => ({
        startWithFade: () => {
          if (!isPlayingRef.current) {
            startPlayback(1800);
          }
        },
      }),
      [startPlayback]
    );

    useEffect(() => {
      return () => {
        clearFade();
        if (audioElRef.current) {
          audioElRef.current.pause();
        }
      };
    }, [clearFade]);

    const toggleMusic = () => {
      if (isPlayingRef.current) {
        stopPlayback();
      } else {
        startPlayback(900);
      }
    };

    return (
      <>
        <audio ref={audioElRef} src="./wedding-song.mp3" loop preload="auto" playsInline />
        {visible && (
          <button
            type="button"
            onClick={toggleMusic}
            aria-label="Toggle music"
            className="fixed top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] z-50 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/80 bg-[#0F241D]/95 text-[#F3E2A9] shadow-[0_6px_18px_rgba(15,36,29,0.3)] transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
          </button>
        )}
      </>
    );
  }
);
