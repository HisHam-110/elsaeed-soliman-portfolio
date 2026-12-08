import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';

export const BugSquasher: React.FC = () => {
  const { lang } = usePortfolio();
  const [count, setCount] = useState(0);
  const [squashed, setSquashed] = useState(false);

  const handleCatch = () => {
    setSquashed(true);
    setCount((c) => c + 1);
    window.setTimeout(() => setSquashed(false), 650);
  };

  return (
    <div className="fixed bottom-5 left-5 z-[55] flex items-center gap-2">
      <motion.button
        type="button"
        onClick={handleCatch}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.86 }}
        data-cursor="SQUASH"
        className="group relative flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)]/95 px-3.5 py-2 font-mono-code text-[11px] font-semibold text-[var(--text-primary)] shadow-xl backdrop-blur-md transition-colors hover:border-[var(--accent)]"
        aria-label={lang === 'ar' ? 'اصطياد Bug' : 'Squash the bug'}
      >
        {/* Funny Animated Visual Bug SVG */}
        <div className="relative flex h-6 w-6 items-center justify-center">
          <AnimatePresence mode="wait">
            {!squashed ? (
              <motion.svg
                key="bug-alive"
                viewBox="0 0 36 36"
                className="h-6 w-6"
                animate={{
                  rotate: [-8, 8, -6, 6, 0],
                  y: [0, -2, 0, -1.5, 0],
                }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  repeatDelay: 1.2,
                  ease: 'easeInOut',
                }}
              >
                {/* Antennae */}
                <path
                  d="M14 9 L10 4 M22 9 L26 4"
                  stroke="#D97745"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {/* Wiggling Legs */}
                <path
                  d="M10 15 L4 13 M9 20 L3 21 M10 25 L5 28 M26 15 L32 13 M27 20 L33 21 M26 25 L31 28"
                  stroke="#F1EFE9"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                {/* Body */}
                <ellipse cx="18" cy="21" rx="7.5" ry="9" fill="#D97745" />
                {/* Head */}
                <circle cx="18" cy="11.5" r="4.2" fill="#F1EFE9" />
                {/* Googly Eyes */}
                <circle cx="16.4" cy="11" r="1.4" fill="#151515" />
                <circle cx="19.6" cy="11" r="1.4" fill="#151515" />
                {/* Shell split line */}
                <path d="M18 15 L18 29" stroke="#151515" strokeWidth="1.4" />
              </motion.svg>
            ) : (
              <motion.div
                key="bug-squashed"
                initial={{ scale: 0.4, rotate: -25 }}
                animate={{ scale: 1.15, rotate: 0 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 16 }}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-[#D97745] text-xs font-extrabold text-[#151515]"
              >
                ✓
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <span className="tracking-wider">
          {lang === 'ar' ? `صائد الأخطاء (${count})` : `QA BUG (${count})`}
        </span>
      </motion.button>
    </div>
  );
};
