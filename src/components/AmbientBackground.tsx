import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const AmbientBackground: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const gridY = useTransform(scrollYProgress, [0, 1], ['0px', '-140px']);
  const slowSpin = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Slow scroll-linked architectural grid */}
      <motion.div
        style={{
          y: gridY,
          backgroundImage:
            'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
          backgroundSize: '84px 84px',
        }}
        className="absolute -inset-y-32 right-0 left-0 opacity-[0.2]"
      />

      {/* Soft ambient warm depth glow */}
      <motion.div
        animate={{ x: ['-5%', '6%', '-5%'], y: ['-4%', '5%', '-4%'] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background: 'radial-gradient(circle, rgba(217, 119, 69, 0.08) 0%, transparent 65%)',
        }}
        className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full"
      />

      {/* 1. Large Dashed Orbital Ring (Top Right) */}
      <motion.svg
        viewBox="0 0 220 220"
        style={{ rotate: slowSpin }}
        animate={{ y: [-12, 14, -12] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[10%] right-[4%] h-44 w-44 opacity-[0.18] sm:h-60 sm:w-60"
      >
        <circle
          cx="110"
          cy="110"
          r="96"
          fill="none"
          stroke="#D97745"
          strokeWidth="1.2"
          strokeDasharray="8 10"
        />
        <circle
          cx="110"
          cy="110"
          r="66"
          fill="none"
          stroke="var(--text-primary)"
          strokeWidth="0.8"
          strokeOpacity="0.4"
        />
        <circle cx="110" cy="14" r="4" fill="#D97745" />
      </motion.svg>

      {/* 2. Rotating Geometric Diamond & Inner Square (Mid Left) */}
      <motion.svg
        viewBox="0 0 140 140"
        animate={{
          rotate: [0, 360],
          y: [-16, 16, -16],
          x: [-8, 10, -8],
        }}
        transition={{
          rotate: { duration: 36, repeat: Infinity, ease: 'linear' },
          y: { duration: 12, repeat: Infinity, ease: 'easeInOut' },
          x: { duration: 15, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute top-[36%] left-[3%] h-28 w-28 opacity-[0.18] sm:h-36 sm:w-36"
      >
        <rect
          x="26"
          y="26"
          width="88"
          height="88"
          rx="12"
          fill="none"
          stroke="#D97745"
          strokeWidth="1.3"
        />
        <rect
          x="44"
          y="44"
          width="52"
          height="52"
          rx="6"
          fill="none"
          stroke="var(--text-primary)"
          strokeWidth="1"
          strokeOpacity="0.5"
          transform="rotate(45 70 70)"
        />
      </motion.svg>

      {/* 3. Wireframe Hexagon Shape (Lower Right) */}
      <motion.svg
        viewBox="0 0 160 160"
        animate={{
          rotate: [0, -360],
          y: [14, -18, 14],
        }}
        transition={{
          rotate: { duration: 42, repeat: Infinity, ease: 'linear' },
          y: { duration: 16, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute right-[6%] bottom-[16%] h-32 w-32 opacity-[0.17] sm:h-44 sm:w-44"
      >
        <polygon
          points="80,10 140,45 140,115 80,150 20,115 20,45"
          fill="none"
          stroke="var(--text-primary)"
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />
        <polygon
          points="80,32 121,56 121,104 80,128 39,104 39,56"
          fill="none"
          stroke="#D97745"
          strokeWidth="1.2"
          strokeDasharray="5 6"
        />
      </motion.svg>

      {/* 4. Floating QA Crosshair & Target Dots (Center-Left / Mid-Right) */}
      <motion.svg
        viewBox="0 0 80 80"
        animate={{
          x: [-14, 18, -14],
          y: [-10, 14, -10],
          rotate: [0, 90, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[68%] left-[12%] h-16 w-16 opacity-[0.22]"
      >
        <circle cx="40" cy="40" r="22" fill="none" stroke="#D97745" strokeWidth="1.3" />
        <line x1="40" y1="6" x2="40" y2="24" stroke="#D97745" strokeWidth="1.3" />
        <line x1="40" y1="56" x2="40" y2="74" stroke="#D97745" strokeWidth="1.3" />
        <line x1="6" y1="40" x2="24" y2="40" stroke="#D97745" strokeWidth="1.3" />
        <line x1="56" y1="40" x2="74" y2="40" stroke="#D97745" strokeWidth="1.3" />
      </motion.svg>

      {/* 5. Floating Triangle & Code Bracket Shape (Upper Left / Mid Right) */}
      <motion.svg
        viewBox="0 0 100 100"
        animate={{
          y: [-18, 12, -18],
          rotate: [-12, 14, -12],
        }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[22%] left-[20%] hidden h-16 w-16 opacity-[0.16] md:block"
      >
        <polygon
          points="50,12 88,82 12,82"
          fill="none"
          stroke="var(--text-primary)"
          strokeWidth="1.3"
        />
        <circle cx="50" cy="56" r="6" fill="#D97745" />
      </motion.svg>

      <motion.svg
        viewBox="0 0 120 120"
        animate={{
          x: [12, -16, 12],
          y: [-12, 16, -12],
        }}
        transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[52%] right-[16%] hidden h-20 w-20 opacity-[0.18] md:block"
      >
        <path
          d="M36 24 L18 60 L36 96"
          fill="none"
          stroke="#D97745"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M84 24 L102 60 L84 96"
          fill="none"
          stroke="#D97745"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="60" cy="60" r="4" fill="var(--text-primary)" />
      </motion.svg>
    </div>
  );
};
