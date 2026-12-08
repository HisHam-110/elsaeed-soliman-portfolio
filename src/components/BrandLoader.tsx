import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Power, SkipForward } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface BrandLoaderProps {
  replayTrigger?: number;
}

type Phase = 'descending' | 'searching' | 'found' | 'flipped' | 'done';

export const BrandLoader: React.FC<BrandLoaderProps> = ({ replayTrigger = 0 }) => {
  const { lang } = usePortfolio();
  const [phase, setPhase] = useState<Phase>(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done';
    return 'descending';
  });

  useEffect(() => {
    if (replayTrigger > 0) {
      setPhase('descending');
    }
  }, [replayTrigger]);

  useEffect(() => {
    if (phase === 'done') return;

    const t1 = window.setTimeout(() => setPhase('searching'), 1150);
    const t2 = window.setTimeout(() => setPhase('found'), 2350);
    const t3 = window.setTimeout(() => setPhase('flipped'), 3050);
    const t4 = window.setTimeout(() => setPhase('done'), 3850);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [replayTrigger]);

  const isVisible = phase !== 'done';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key={`intro-${replayTrigger}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] overflow-hidden bg-[#090c0a] text-[#f5f1e8] select-none"
        >
          {/* Faint hidden QA scribbles on the dark wall */}
          <div className="pointer-events-none absolute inset-0 font-mono-code text-xs text-[#38b87c]/30">
            <span className="absolute top-[20%] left-[12%] -rotate-6">
              // Mission: Find Light Switch
            </span>
            <span className="absolute top-[24%] right-[14%] rotate-3">
              GET /lights → 503 Dark
            </span>
            <span className="absolute bottom-[20%] left-[18%] rotate-2">
              QA: Checking power circuit...
            </span>
          </div>

          {/* Wall Light Switch — positioned right where Elsaeed's flashlight points */}
          <div
            className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
            style={{ left: '75%', top: '57%' }}
          >
            <motion.button
              type="button"
              onClick={() => {
                setPhase('flipped');
                window.setTimeout(() => setPhase('done'), 750);
              }}
              animate={
                phase === 'found'
                  ? {
                      scale: [1, 1.14, 1],
                      boxShadow: [
                        '0 0 0px #f5c969',
                        '0 0 38px rgba(245,201,105,0.85)',
                        '0 0 22px rgba(245,201,105,0.55)',
                      ],
                    }
                  : phase === 'flipped'
                  ? { scale: 1.08 }
                  : { scale: 1 }
              }
              transition={{ duration: 0.55 }}
              className={`relative flex h-24 w-16 flex-col items-center justify-between rounded-xl border-2 p-2.5 transition-colors ${
                phase === 'flipped'
                  ? 'border-[#fffdf8] bg-[#f5f1e8] text-[#171b18]'
                  : phase === 'found'
                  ? 'border-[#f5c969] bg-[#1e2420] text-[#f5c969]'
                  : 'border-[#2c342f] bg-[#141816] text-[#6d7770]'
              }`}
              aria-label="Light switch"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current opacity-40" />

              <div
                className={`relative flex h-12 w-9 flex-col items-center justify-center rounded-md border transition-all duration-200 ${
                  phase === 'flipped'
                    ? 'border-[#185c42] bg-[#38b87c] text-[#0a0d0b] shadow-inner'
                    : 'border-[#4a544e] bg-[#222925] text-[#f5c969]'
                }`}
              >
                <Power size={15} />
                <span className="mt-0.5 font-mono-code text-[8px] font-bold">
                  {phase === 'flipped' ? 'ON' : 'OFF'}
                </span>
              </div>

              <span className="h-1.5 w-1.5 rounded-full bg-current opacity-40" />

              {phase === 'found' && (
                <motion.span
                  initial={{ scale: 0.8, opacity: 0.9 }}
                  animate={{ scale: 1.85, opacity: 0 }}
                  transition={{ duration: 0.75, repeat: Infinity }}
                  className="pointer-events-none absolute inset-0 rounded-xl border-2 border-[#f5c969]"
                />
              )}
            </motion.button>
          </div>

          {/* Rappelling Cartoon Elsaeed on a Vertical Rope from the Top */}
          <motion.div
            initial={{ y: '-85vh', rotate: -8 }}
            animate={
              phase === 'descending'
                ? { y: '18vh', rotate: [-8, 5, -2] }
                : phase === 'searching'
                ? { y: ['18vh', '24vh', '16vh', '22vh'], rotate: [-2, 8, -7, 1] }
                : phase === 'found'
                ? { y: '22vh', rotate: 0 }
                : { y: '-95vh', rotate: 4 }
            }
            transition={
              phase === 'descending'
                ? { duration: 1.15, ease: [0.22, 1, 0.36, 1] }
                : phase === 'searching'
                ? { duration: 1.2, ease: 'easeInOut' }
                : phase === 'flipped'
                ? { duration: 0.55, ease: [0.55, 0, 1, 0.45] }
                : { duration: 0.35 }
            }
            style={{
              transformOrigin: '48.5% -60vh',
              left: 'clamp(4%, 18vw, 24%)',
            }}
            className="absolute top-0 z-30 w-[290px] sm:w-[390px] md:w-[440px]"
          >
            {/* Seamless Extending Ceiling Rope (aligned to rope_x = 48.5%) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[99%] h-[110vh] w-[5px] -translate-x-1/2 border-x border-[#171b18] bg-[#c7b377]"
              style={{ left: '48.5%' }}
            />

            {/* Speech Bubble above Elsaeed */}
            <motion.div
              key={phase}
              initial={{ opacity: 0, y: 8, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="absolute top-[14%] right-[4%] z-40 w-max max-w-[235px] rounded-xl border-1.5 border-[#f5f1e8] bg-[#171c19] px-3.5 py-2 text-xs font-bold text-[#f5f1e8] shadow-[4px_4px_0px_#38b87c] sm:text-sm"
            >
              {phase === 'descending' &&
                (lang === 'ar'
                  ? 'ثانية واحدة.. نازل أدور على المفتاح! 🔦'
                  : 'Dropping in.. looking for the switch! 🔦')}
              {phase === 'searching' &&
                (lang === 'ar' ? 'فين مفتاح النور في الضلمة دي؟ 👀' : 'Where is that light switch? 👀')}
              {phase === 'found' &&
                (lang === 'ar' ? 'لقيته! يلا ننوّر الموقع ⚡' : "Found it! Let's light it up ⚡")}
              {phase === 'flipped' &&
                (lang === 'ar' ? 'نوّرنا! أهلاً بيك ✨' : 'Lights ON! Welcome ✨')}
            </motion.div>

            {/* Transparent Cutout Cartoon Image of Elsaeed */}
            <div className="relative w-full">
              <img
                src="/images/elsaeed-cartoon.png"
                alt="Elsaeed rappelling with flashlight"
                className="block h-auto w-full drop-shadow-[0_14px_24px_rgba(0,0,0,0.75)]"
                draggable={false}
              />

              {/* Volumetric Flashlight Beam Cone originating from exact lens tip (99.1%, 93.6%) */}
              <motion.div
                aria-hidden="true"
                animate={
                  phase === 'searching'
                    ? { rotate: [-14, 16, -10, 2], opacity: [0.85, 1, 0.9, 1] }
                    : phase === 'found'
                    ? { rotate: 0, opacity: 1 }
                    : { rotate: -6, opacity: 0.85 }
                }
                transition={{ duration: 1.15, ease: 'easeInOut' }}
                style={{
                  left: '98.2%',
                  top: '93.5%',
                  transformOrigin: '0% 50%',
                  background:
                    'linear-gradient(90deg, rgba(255,244,196,0.72) 0%, rgba(255,232,148,0.28) 45%, rgba(255,232,148,0) 100%)',
                  clipPath: 'polygon(0 45%, 100% 0%, 100% 100%, 0 55%)',
                }}
                className="pointer-events-none absolute -translate-y-1/2 h-44 w-56 sm:h-60 sm:w-80 md:w-[360px]"
              />

              {/* Bright lens flare dot at flashlight tip */}
              <span
                aria-hidden="true"
                style={{ left: '98.5%', top: '93.5%' }}
                className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fff9d6] blur-[2px]"
              />
            </div>
          </motion.div>

          {/* Expanding Radial Warm Light Burst when the switch flips ON */}
          {phase === 'flipped' && (
            <motion.div
              initial={{ scale: 0, opacity: 0.95 }}
              animate={{ scale: 26, opacity: 1 }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              style={{
                left: '75%',
                top: '57%',
                background:
                  'radial-gradient(circle, #fffdf8 0%, #f5f1e8 65%, rgba(245,241,232,0) 100%)',
              }}
              className="pointer-events-none absolute z-40 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full"
            />
          )}

          {/* Skip Button */}
          <button
            type="button"
            onClick={() => setPhase('done')}
            className="absolute top-5 right-5 z-50 inline-flex items-center gap-1.5 rounded-full border border-[#f5f1e8]/25 bg-[#171c19]/80 px-3.5 py-1.5 text-xs font-semibold text-[#f5f1e8]/80 backdrop-blur-xs transition-colors hover:border-[#f5f1e8] hover:text-white"
          >
            <span>{lang === 'ar' ? 'تخطي' : 'Skip'}</span>
            <SkipForward size={13} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
