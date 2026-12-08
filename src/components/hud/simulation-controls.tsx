'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useSolarSystemSimulation } from '../canvas/scene-manager/scenes/solar-system/solar-system-store';
import { useHomePlanetStore } from '../home/home-planet-state';
import { useNavigationStore } from '../navigation/navigation-store';

export function SimulationControls() {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const controlsRef = React.useRef<HTMLDivElement>(null);
  const toggleRef = React.useRef<HTMLButtonElement>(null);

  const isPaused = useSolarSystemSimulation((s) => s.isPaused);
  const timeScale = useSolarSystemSimulation((s) => s.timeScale);
  const setPaused = useSolarSystemSimulation((s) => s.setPaused);
  const setTimeScale = useSolarSystemSimulation((s) => s.setTimeScale);

  const heroPhase = useHomePlanetStore((s) => s.phase);
  const inSystem = heroPhase === 'dismissed';

  const navState = useNavigationStore((s) => s.state);
  const isViewingSection = navState === 'viewingSection';

  React.useEffect(() => {
    if (!isExpanded) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !controlsRef.current?.contains(event.target)) {
        setIsExpanded(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsExpanded(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isExpanded]);

  // Only show when in system and not currently reading a section
  if (!inSystem || isViewingSection) return null;

  return (
    <motion.div
      ref={controlsRef}
      className="fixed top-6 right-4 md:right-8 z-50 flex flex-col items-end gap-2 pointer-events-auto"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
    >
      <button
        ref={toggleRef}
        type="button"
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/70 px-3 py-2 text-[10px] font-semibold text-white/65 shadow-xl backdrop-blur-xl transition-colors hover:border-white/20 hover:text-white"
        aria-label={`Time controls, ${isPaused ? 'paused' : `${timeScale}x`}`}
        aria-expanded={isExpanded}
        aria-controls="simulation-time-panel"
        onClick={() => setIsExpanded((expanded) => !expanded)}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <span>{isPaused ? 'Paused' : `${timeScale}x`}</span>
        <svg
          className={cn('transition-transform', isExpanded && 'rotate-180')}
          width="10"
          height="10"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path d="m2 4 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded ? (
          <motion.div
            id="simulation-time-panel"
            className="rounded-2xl border border-white/10 bg-black/75 p-2 shadow-2xl backdrop-blur-xl"
            role="group"
            aria-label="Time control settings"
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.16 }}
          >
            <div className="px-2 pt-1 text-center text-[9px] font-bold uppercase tracking-widest text-white/40">
              Time Control
            </div>
            <div className="flex gap-1 pt-2">
              <button
                type="button"
                className={cn(
                  'w-10 h-10 rounded-xl flex items-center justify-center transition-all',
                  isPaused
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-transparent'
                )}
                onClick={() => setPaused(!isPaused)}
                aria-label={isPaused ? 'Resume time' : 'Pause time'}
                aria-pressed={isPaused}
              >
                {isPaused ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                  </svg>
                )}
              </button>

              <div className="w-[1px] bg-white/10 mx-1 my-2" />

              {[0.5, 1, 3, 5].map((speed) => {
                const isActive = timeScale === speed && !isPaused;
                return (
                  <button
                    key={speed}
                    type="button"
                    aria-pressed={isActive}
                    className={cn(
                      'w-10 h-10 rounded-xl flex items-center justify-center text-[11px] font-bold transition-all',
                      isActive
                        ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.2)]'
                        : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white border border-transparent'
                    )}
                    onClick={() => {
                      setTimeScale(speed);
                      setPaused(false);
                    }}
                  >
                    {speed}x
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}

export default SimulationControls;
