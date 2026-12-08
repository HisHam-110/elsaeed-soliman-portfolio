import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowDownLeft, Download, Terminal, CheckCircle2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { MagneticButton } from './MagneticButton';
import { SplitText } from './SplitText';

interface HeroProps {
  ready?: boolean;
  onExploreWork?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ ready = true, onExploreWork }) => {
  const { data, lang, trackCvDownload } = usePortfolio();
  const { profile } = data;

  const sectionRef = useRef<HTMLElement>(null);
  const stage3DRef = useRef<HTMLDivElement>(null);
  const frameBackRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);

  const [codeTransformed, setCodeTransformed] = useState(false);

  const ArrowIcon = lang === 'ar' ? ArrowDownLeft : ArrowDownRight;

  // Cinematic reveal on load
  useEffect(() => {
    if (!ready) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setCodeTransformed(true);
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        '.hero-stagger',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.08 }
      );

      if (frameBackRef.current) {
        tl.fromTo(
          frameBackRef.current,
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 1.0, ease: 'power3.out' },
          '-=0.7'
        );
      }

      if (portraitWrapRef.current && portraitImgRef.current) {
        tl.fromTo(
          portraitWrapRef.current,
          { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.15, ease: 'power4.inOut' },
          '-=0.85'
        ).fromTo(
          portraitImgRef.current,
          { scale: 1.22 },
          { scale: 1.03, duration: 1.35, ease: 'power3.out' },
          '<'
        );
      }
    }, sectionRef);

    const morphTimer = window.setTimeout(() => setCodeTransformed(true), 1200);

    return () => {
      ctx.revert();
      window.clearTimeout(morphTimer);
    };
  }, [ready]);

  // Controlled 3D depth parallax on the clean portrait & architectural back-frame
  useEffect(() => {
    const stage = stage3DRef.current;
    const back = frameBackRef.current;
    const wrap = portraitWrapRef.current;
    const img = portraitImgRef.current;
    const light = lightRef.current;
    if (!stage || !wrap || !img) return;

    const isFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return;

    const xImg = gsap.quickTo(img, 'x', { duration: 0.6, ease: 'power3.out' });
    const yImg = gsap.quickTo(img, 'y', { duration: 0.6, ease: 'power3.out' });
    const rxWrap = gsap.quickTo(wrap, 'rotateX', { duration: 0.6, ease: 'power3.out' });
    const ryWrap = gsap.quickTo(wrap, 'rotateY', { duration: 0.6, ease: 'power3.out' });
    const xBack = back ? gsap.quickTo(back, 'x', { duration: 0.75, ease: 'power3.out' }) : null;
    const yBack = back ? gsap.quickTo(back, 'y', { duration: 0.75, ease: 'power3.out' }) : null;

    const onMove = (e: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      xImg(-nx * 16);
      yImg(-ny * 16);
      rxWrap(-ny * 7);
      ryWrap(nx * 7);

      if (xBack && yBack) {
        xBack(nx * 18);
        yBack(ny * 18);
      }

      if (light) {
        const wRect = wrap.getBoundingClientRect();
        const px = ((e.clientX - wRect.left) / wRect.width) * 100;
        const py = ((e.clientY - wRect.top) / wRect.height) * 100;
        light.style.background = `radial-gradient(circle 280px at ${px}% ${py}%, rgba(217, 119, 69, 0.25), transparent 70%)`;
        light.style.opacity = '1';
      }
    };

    const onEnter = () => {
      gsap.to(img, { scale: 1.08, duration: 0.65, ease: 'power3.out' });
    };

    const onLeave = () => {
      xImg(0);
      yImg(0);
      rxWrap(0);
      ryWrap(0);
      if (xBack && yBack) {
        xBack(0);
        yBack(0);
      }
      gsap.to(img, { scale: 1.03, duration: 0.65, ease: 'power3.out' });
      if (light) light.style.opacity = '0';
    };

    stage.addEventListener('mousemove', onMove);
    wrap.addEventListener('mouseenter', onEnter);
    stage.addEventListener('mouseleave', onLeave);

    return () => {
      stage.removeEventListener('mousemove', onMove);
      wrap.removeEventListener('mouseenter', onEnter);
      stage.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden border-b border-[var(--border)] pt-24 pb-10 sm:pt-28 sm:pb-12"
    >
      {/* Purposeful Architectural Code Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
          backgroundSize: '88px 88px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 65% 45%, black 15%, transparent 100%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl flex-1 px-4 sm:px-8">
        {/* Top Meta Strip */}
        <div className="hero-stagger mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div className="flex items-center gap-2.5 font-mono-code text-xs text-[var(--text-primary)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>
            <span className="tracking-wider uppercase">
              {profile.availableForWork
                ? profile.availabilityLabel[lang]
                : lang === 'ar'
                ? 'مشغول حالياً'
                : 'CURRENTLY BOOKED'}
            </span>
          </div>

          <div className="font-mono-code text-[11px] tracking-widest text-[var(--text-secondary)] uppercase">
            01 — {lang === 'ar' ? 'من الكود إلى التجربة' : 'FROM CODE TO EXPERIENCE'}
          </div>
        </div>

        {/* Main Asymmetrical Grid */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Identity + Interactive Code-to-UI Fragment */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="hero-stagger mb-3 font-mono-code text-xs tracking-[0.2em] text-[var(--accent)] uppercase">
              {profile.role[lang]}
            </div>

            <SplitText
              as="h1"
              triggerOnScroll={false}
              delay={0.08}
              text={
                lang === 'ar'
                  ? 'السعيد سليمان — مهندس جودة برمجيات'
                  : 'ELSAEED SOLIMAN'
              }
              className={`font-display text-3xl font-extrabold text-[var(--text-primary)] sm:text-5xl xl:text-[3.75rem] ${
                lang === 'ar' ? 'leading-[1.24]' : 'leading-[1.06]'
              }`}
            />

            {lang === 'en' && (
              <div className="hero-stagger mt-3 font-display text-xl font-semibold leading-[1.3] text-[var(--text-secondary)] sm:text-2xl">
                Transforming code &amp; test specs into{' '}
                <span className="text-[var(--accent)]">zero-defect</span> digital experiences.
              </div>
            )}

            <p className="hero-stagger mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {profile.tagline[lang]}
            </p>

            {/* Interactive Code-to-UI Transformation Fragment */}
            <div className="hero-stagger mt-6 max-w-md">
              <button
                type="button"
                onClick={() => setCodeTransformed((v) => !v)}
                data-cursor={codeTransformed ? 'CODE' : 'UI'}
                className="group w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] p-3.5 text-start transition-colors hover:border-[var(--accent)]/60"
              >
                <div className="mb-2 flex items-center justify-between font-mono-code text-[10px] text-[var(--text-secondary)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Terminal size={12} className="text-[var(--accent)]" />
                    {codeTransformed
                      ? lang === 'ar'
                        ? 'مكوّن واجهة حي (اضغط لعرض الكود)'
                        : 'LIVE INTERFACE FRAGMENT (CLICK FOR CODE)'
                      : lang === 'ar'
                      ? 'كود التحقق من الجودة (اضغط للتحويل)'
                      : 'QA VERIFICATION CODE (CLICK TO TRANSFORM)'}
                  </span>
                  <span className="text-[var(--accent)]">200 OK</span>
                </div>

                {!codeTransformed ? (
                  <div className="font-mono-code text-xs leading-relaxed text-[var(--text-primary)]">
                    <span className="text-[var(--accent)]">await</span> postman.test(
                    <span className="text-[var(--text-secondary)]">&apos;/v1/release&apos;</span>
                    ).expect(<span className="text-[var(--accent)]">true</span>);
                  </div>
                ) : (
                  <div className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
                      <CheckCircle2 size={14} className="text-[var(--accent)]" />
                      <span>
                        {lang === 'ar'
                          ? 'واجهات API وقواعد SQL مستقرة 100%'
                          : 'API Contracts & SQL Integrity Verified'}
                      </span>
                    </div>
                    <span className="font-mono-code text-[10px] text-[var(--accent)]">PASS</span>
                  </div>
                )}
              </button>
            </div>

            {/* Magnetic CTAs */}
            <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3.5">
              <MagneticButton
                onClick={onExploreWork}
                cursorLabel="WORK"
                className="gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-bold text-[#151515] transition-colors hover:bg-[var(--accent-hover)]"
              >
                <span>{lang === 'ar' ? 'استعرض الأعمال' : 'Explore Selected Work'}</span>
                <ArrowIcon size={16} />
              </MagneticButton>

              <MagneticButton
                href={profile.cvUrl}
                download="Elsaeed_Soliman_CV.pdf"
                onClick={trackCvDownload}
                cursorLabel="CV"
                className="editorial-btn gap-2 rounded-full bg-[var(--bg-secondary)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)]"
              >
                <Download size={15} className="text-[var(--accent)]" />
                <span>{lang === 'ar' ? 'السيرة الذاتية' : 'Download Resume'}</span>
              </MagneticButton>
            </div>
          </div>

          {/* Right: Clean Unobstructed Personal Portrait with 3D Depth */}
          <div
            ref={stage3DRef}
            className="order-1 lg:order-2 lg:col-span-5"
            style={{ perspective: '1200px' }}
          >
            <div className="relative mx-auto max-w-[340px] sm:max-w-[400px]">
              {/* Counter-moving architectural frame behind portrait for pure 3D depth */}
              <div
                ref={frameBackRef}
                aria-hidden="true"
                className="absolute -inset-3 -z-10 rounded-2xl border border-[var(--accent)]/30 will-change-transform"
              />

              {/* Main Personal Portrait with Cinematic Mask Reveal */}
              <div
                ref={portraitWrapRef}
                data-cursor="ELSAEED"
                className="relative aspect-[4/4.65] w-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] shadow-2xl will-change-transform"
              >
                <img
                  ref={portraitImgRef}
                  src={profile.avatarUrl}
                  alt={profile.name[lang]}
                  className="h-full w-full object-cover object-[center_16%] will-change-transform"
                  draggable={false}
                />

                <div
                  aria-hidden="true"
                  className="portrait-vignette pointer-events-none absolute inset-0"
                />

                <div
                  ref={lightRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 mix-blend-screen"
                />

                <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex items-center justify-between border-t border-[rgba(241,239,233,0.18)] pt-2.5 font-mono-code text-[10px] tracking-widest text-[#F1EFE9]/85 uppercase">
                  <span>{profile.name[lang]}</span>
                  <span className="text-[var(--accent)]">QA / QC</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="hero-stagger relative mx-auto mt-10 flex w-full max-w-7xl items-center justify-between px-4 font-mono-code text-[11px] tracking-widest text-[var(--text-secondary)] uppercase sm:px-8">
        <span>{lang === 'ar' ? 'مرر للأسفل للاستكشاف' : 'SCROLL TO EXPLORE'}</span>
        <span>01 / 06</span>
      </div>
    </section>
  );
};
