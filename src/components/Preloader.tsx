import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SkipForward, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface PreloaderProps {
  onComplete?: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const { data, lang } = usePortfolio();
  const rootRef = useRef<HTMLDivElement>(null);
  const topShutterRef = useRef<HTMLDivElement>(null);
  const botShutterRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const scanLineRef = useRef<HTMLDivElement>(null);
  const bugTagRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const lightSweepRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [bugFixed, setBugFixed] = useState(false);
  const [done, setDone] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const finishIntro = () => {
    setDone(true);
    onComplete?.();
  };

  const handleSkip = () => {
    if (tlRef.current) tlRef.current.kill();
    if (rootRef.current) {
      gsap.to(rootRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.out',
        onComplete: finishIntro,
      });
    } else {
      finishIntro();
    }
  };

  useEffect(() => {
    if (done) {
      onComplete?.();
      return;
    }

    const root = rootRef.current;
    const topS = topShutterRef.current;
    const botS = botShutterRef.current;
    const stage = stageRef.current;
    const grid = gridRef.current;
    const scanLine = scanLineRef.current;
    const bugTag = bugTagRef.current;
    const nameEl = nameRef.current;
    const underline = underlineRef.current;
    const pWrap = portraitWrapRef.current;
    const pImg = portraitImgRef.current;
    const pSweep = lightSweepRef.current;
    const counter = counterRef.current;

    if (!root || !topS || !botS || !stage || !scanLine || !nameEl || !pWrap || !pImg) return;

    const chars = nameEl.querySelectorAll('.cin-char');
    const checks = stage.querySelectorAll('.cin-check');
    const pct = { val: 0 };

    const tl = gsap.timeline({ onComplete: finishIntro });
    tlRef.current = tl;

    // ACT 1 — DARKNESS & PRECISION QA SCANNER
    tl.fromTo(
      scanLine,
      { yPercent: -100, opacity: 0 },
      { yPercent: 1000, opacity: 1, duration: 0.75, ease: 'power2.inOut' }
    );

    if (grid) {
      tl.fromTo(
        grid,
        { opacity: 0 },
        { opacity: 0.22, duration: 0.5, ease: 'power2.out' },
        '<0.15'
      );
    }

    // Percentage telemetry running smoothly across Acts 1–4
    if (counter) {
      tl.to(
        pct,
        {
          val: 100,
          duration: 3.1,
          ease: 'power2.inOut',
          onUpdate: () => {
            counter.textContent = String(Math.round(pct.val)).padStart(3, '0');
          },
        },
        0.1
      );
    }

    // ACT 2 — QA STRESS TEST & BUG INTERCEPTION
    tl.fromTo(
      checks,
      { opacity: 0, y: 20, z: -100, rotateX: 16 },
      {
        opacity: 1,
        y: 0,
        z: 0,
        rotateX: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
      },
      '-=0.35'
    );

    if (bugTag) {
      tl.fromTo(
        bugTag,
        { opacity: 0, scale: 0.85 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.3,
          ease: 'power3.out',
          onComplete: () => {
            window.setTimeout(() => setBugFixed(true), 260);
          },
        },
        '-=0.25'
      );
    }

    // ACT 3 — MONUMENTAL IDENTITY REVEAL
    tl.fromTo(
      chars,
      { yPercent: 120, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.025,
        ease: 'power4.out',
      },
      '+=0.12'
    );

    if (underline) {
      tl.fromTo(
        underline,
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: 0.55, ease: 'power3.inOut' },
        '-=0.35'
      );
    }

    // ACT 4 — CENTERPIECE PORTRAIT SHUTTER OPENING & DRAMATIC LIGHTING
    tl.fromTo(
      pWrap,
      { clipPath: 'inset(50% 0% 50% 0%)', opacity: 0, scale: 0.94 },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
        scale: 1,
        duration: 0.85,
        ease: 'power4.inOut',
      },
      '-=0.2'
    ).fromTo(
      pImg,
      { scale: 1.24 },
      { scale: 1.02, duration: 1.05, ease: 'power3.out' },
      '<'
    );

    if (pSweep) {
      tl.fromTo(
        pSweep,
        { xPercent: -90, opacity: 0 },
        { xPercent: 95, opacity: 0.95, duration: 0.9, ease: 'power2.inOut' },
        '<'
      );
    }

    // ACT 5 — GRAND CAMERA PULL-BACK & SPLIT-SHUTTER REVEAL
    tl.to(
      stage,
      {
        scale: 0.9,
        opacity: 0,
        duration: 0.48,
        ease: 'power3.in',
      },
      '+=0.32'
    )
      .to(
        topS,
        {
          yPercent: -100,
          duration: 0.72,
          ease: 'power4.inOut',
        },
        '-=0.18'
      )
      .to(
        botS,
        {
          yPercent: 100,
          duration: 0.72,
          ease: 'power4.inOut',
        },
        '<'
      );

    return () => {
      tl.kill();
    };
  }, [done]);

  if (done) return null;

  const displayName = lang === 'ar' ? 'السعيد سليمان' : 'ELSAEED SOLIMAN';
  const tokens = lang === 'ar' ? displayName.split(' ') : displayName.split('');

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[110] overflow-hidden text-[#F1EFE9] select-none"
    >
      {/* Dual Split-Shutter Backdrops */}
      <div
        ref={topShutterRef}
        className="absolute top-0 right-0 left-0 h-1/2 bg-[#151515]"
      />
      <div
        ref={botShutterRef}
        className="absolute right-0 bottom-0 left-0 h-1/2 bg-[#151515]"
      />

      {/* Architectural Moving Grid */}
      <div
        ref={gridRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(241,239,233,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(241,239,233,0.12) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          animation: 'bg-grid-drift 18s linear infinite',
        }}
      />

      {/* Subtle Moving Background QA Telemetry & Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute top-1/4 left-1/4 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35"
          style={{
            background: 'radial-gradient(circle, rgba(217,119,69,0.2) 0%, transparent 70%)',
            animation: 'bg-float-slow 9s ease-in-out infinite',
          }}
        />
        <div
          className="absolute right-1/5 bottom-1/4 h-80 w-80 rounded-full opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(241,239,233,0.12) 0%, transparent 70%)',
            animation: 'bg-float-slow 11s ease-in-out infinite reverse',
          }}
        />
        <span
          className="absolute top-[18%] left-[12%] font-mono-code text-[10px] tracking-[0.25em] text-[#F1EFE9]/15"
          style={{ animation: 'bg-float-slow 7s ease-in-out infinite' }}
        >
          POST /API/VERIFY → 200
        </span>
        <span
          className="absolute right-[10%] bottom-[22%] font-mono-code text-[10px] tracking-[0.25em] text-[#D97745]/25"
          style={{ animation: 'bg-float-slow 8s ease-in-out infinite reverse' }}
        >
          SQL INTEGRITY: PASS
        </span>
        <span
          className="absolute top-[72%] left-[16%] font-mono-code text-[10px] tracking-[0.25em] text-[#F1EFE9]/15"
          style={{ animation: 'bg-float-slow 10s ease-in-out infinite' }}
        >
          E2E REGRESSION ✓
        </span>
      </div>

      {/* ACT 1: Travelling Laser QA Scanner Beam */}
      <div
        ref={scanLineRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-0 left-0 z-20 h-[2px] bg-gradient-to-r from-transparent via-[#D97745] to-transparent shadow-[0_0_24px_rgba(217,119,69,0.9)]"
      />

      {/* Top HUD */}
      <div className="relative z-30 flex items-center justify-between p-6 font-mono-code text-[11px] tracking-widest text-[#96928B] uppercase sm:px-10">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#D97745]" />
          <span>QA / QC ARCHITECT</span>
          <span className="text-[#F1EFE9]">
            [<span ref={counterRef}>000</span>%]
          </span>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(241,239,233,0.2)] bg-[#1D1D1B] px-3.5 py-1.5 text-[10px] font-semibold tracking-widest text-[#F1EFE9] transition-colors hover:border-[#D97745] hover:text-[#D97745]"
        >
          <span>{lang === 'ar' ? 'تخطي' : 'SKIP'}</span>
          <SkipForward size={12} />
        </button>
      </div>

      {/* Main 3D Stage */}
      <div
        ref={stageRef}
        style={{ perspective: '1200px' }}
        className="relative z-20 mx-auto flex h-[calc(100vh-140px)] max-w-5xl flex-col items-center justify-center px-6"
      >
        {/* ACT 2: Live QA Verification & Bug Interception Strip */}
        <div className="mb-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {[
            { k: 'API', v: '200 OK' },
            { k: 'SQL', v: 'VERIFIED' },
            { k: 'E2E', v: '14 APPS' },
          ].map((item) => (
            <div
              key={item.k}
              className="cin-check flex items-center gap-2 rounded-full border border-[rgba(241,239,233,0.14)] bg-[#1D1D1B] px-3.5 py-1.5 font-mono-code text-[10px] tracking-wider"
            >
              <span className="text-[#96928B]">{item.k}:</span>
              <span className="font-bold text-[#F1EFE9]">{item.v}</span>
              <CheckCircle2 size={11} className="text-[#D97745]" />
            </div>
          ))}

          {/* Live Bug Interception Pill */}
          <div
            ref={bugTagRef}
            className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono-code text-[10px] font-bold tracking-wider transition-colors duration-300 ${
              bugFixed
                ? 'border-[#D97745] bg-[#D97745] text-[#151515]'
                : 'border-[#D97745]/60 bg-[#D97745]/15 text-[#D97745]'
            }`}
          >
            <ShieldCheck size={12} />
            <span>
              {bugFixed
                ? lang === 'ar'
                  ? 'تم إصلاح الثغرة ✓'
                  : 'BUG INTERCEPTED ✓'
                : lang === 'ar'
                ? 'فحص الثغرات...'
                : 'SCANNING EDGE CASES...'}
            </span>
          </div>
        </div>

        {/* ACT 3: Monumental Name Identity */}
        <div className="relative text-center">
          <div
            ref={nameRef}
            className="font-display text-3xl font-bold tracking-tight text-[#F1EFE9] sm:text-5xl md:text-6xl"
          >
            {tokens.map((tok, i) => (
              <span
                key={i}
                style={
                  lang === 'ar'
                    ? { marginInlineEnd: i < tokens.length - 1 ? '0.28em' : undefined }
                    : undefined
                }
                className="inline-block overflow-hidden align-bottom pb-1"
              >
                <span className="cin-char inline-block will-change-transform">
                  {tok === ' ' ? '\u00A0' : tok}
                </span>
              </span>
            ))}
          </div>
          <div
            ref={underlineRef}
            className="mx-auto mt-3 h-[2px] w-40 bg-[#D97745] sm:w-64"
          />
        </div>

        {/* ACT 4: Centerpiece Portrait Shutter Reveal */}
        <div
          ref={portraitWrapRef}
          style={{ clipPath: 'inset(50% 0% 50% 0%)' }}
          className="relative mt-7 aspect-[4/4.5] w-44 overflow-hidden rounded-2xl border border-[#D97745]/55 bg-[#1D1D1B] shadow-2xl sm:w-56"
        >
          <img
            ref={portraitImgRef}
            src={data.profile.avatarUrl}
            alt={data.profile.name[lang]}
            className="h-full w-full object-cover object-[center_16%] will-change-transform"
            draggable={false}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151515]/80 via-transparent to-transparent"
          />
          <div
            ref={lightSweepRef}
            aria-hidden="true"
            style={{
              background:
                'linear-gradient(105deg, transparent 25%, rgba(217,119,69,0.34) 50%, transparent 75%)',
            }}
            className="pointer-events-none absolute inset-0 mix-blend-screen"
          />
          <div className="absolute right-3 bottom-2.5 left-3 flex items-center justify-between font-mono-code text-[9px] tracking-widest text-[#F1EFE9]/90 uppercase">
            <span>{lang === 'ar' ? 'مهندس جودة' : 'QA ENGINEER'}</span>
            <span className="text-[#D97745]">CERTIFIED</span>
          </div>
        </div>
      </div>

      {/* Bottom HUD */}
      <div className="relative z-30 flex items-center justify-between px-6 pb-6 font-mono-code text-[10px] tracking-widest text-[#96928B] uppercase sm:px-10">
        <span>{data.profile.location[lang]}</span>
        <span>PRECISION • RELIABILITY • CRAFT</span>
      </div>
    </div>
  );
};
