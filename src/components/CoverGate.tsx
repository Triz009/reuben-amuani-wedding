import { useEffect, useRef, useState } from 'react';

interface CoverGateProps {
  onCurtainStart: () => void;
  onCurtainComplete: () => void;
}

export function CoverGate({ onCurtainStart, onCurtainComplete }: CoverGateProps) {
  const [unmounted, setUnmounted] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const leftRef = useRef<HTMLDivElement | null>(null);
  const rightRef = useRef<HTMLDivElement | null>(null);
  const ctaRef = useRef<HTMLButtonElement | null>(null);
  const triggeredRef = useRef(false);

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const img = new Image();
    img.src = './cover-mobile.png';
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {
        // Ignore decode errors
      });
    }

    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, []);

  const handleOpenClick = () => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;

    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    if (rootRef.current) rootRef.current.style.pointerEvents = 'none';
    if (ctaRef.current) ctaRef.current.style.display = 'none';

    if (leftRef.current) leftRef.current.style.transform = 'translate3d(-101%, 0, 0)';
    if (rightRef.current) rightRef.current.style.transform = 'translate3d(101%, 0, 0)';

    onCurtainStart();

    window.setTimeout(() => {
      onCurtainComplete();
      setUnmounted(true);
    }, 8600);
  };

  if (unmounted) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-50 flex h-[100dvh] min-h-[100dvh] items-center justify-center overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Cover"
    >
      {/* Left Split Cover Half */}
      <div
        ref={leftRef}
        style={{
          willChange: 'transform',
          backfaceVisibility: 'hidden',
          transform: 'translate3d(0, 0, 0)',
          transition: 'transform 8.5s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="absolute inset-y-0 left-0 m-0 w-[calc(50%+1px)] overflow-hidden border-none bg-[#0B1E17] p-0"
      >
        <img
          src="./cover-mobile.png"
          alt=""
          aria-hidden="true"
          decoding="sync"
          loading="eager"
          className="pointer-events-none h-[100dvh] w-[200%] max-w-none object-cover object-center md:object-contain"
        />
      </div>

      {/* Right Split Cover Half */}
      <div
        ref={rightRef}
        style={{
          willChange: 'transform',
          backfaceVisibility: 'hidden',
          transform: 'translate3d(0, 0, 0)',
          transition: 'transform 8.5s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="absolute inset-y-0 right-0 m-0 w-[calc(50%+1px)] overflow-hidden border-none bg-[#0B1E17] p-0"
      >
        <img
          src="./cover-mobile.png"
          alt=""
          aria-hidden="true"
          decoding="sync"
          loading="eager"
          className="pointer-events-none -ml-[100%] h-[100dvh] w-[200%] max-w-none object-cover object-center md:object-contain"
        />
      </div>

      {/* "HMET RAWH" CTA Button over the warm marble steps near the bottom */}
      <button
        ref={ctaRef}
        type="button"
        onClick={handleOpenClick}
        className="fixed bottom-[max(2rem,env(safe-area-inset-bottom))] left-1/2 z-30 inline-flex min-h-[48px] -translate-x-1/2 cursor-pointer items-center justify-center rounded-full border border-[#C8A45D]/70 bg-[#14261E] px-10 py-3.5 text-xs font-bold tracking-[0.24em] whitespace-nowrap text-[#F3E2A9] uppercase shadow-[0_10px_28px_rgba(12,35,27,0.45)] transition-transform duration-200 hover:scale-[1.04] hover:bg-[#1B3328] active:scale-[0.97]"
      >
        HMET RAWH
      </button>
    </div>
  );
}
