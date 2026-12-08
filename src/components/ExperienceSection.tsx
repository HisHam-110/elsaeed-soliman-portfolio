import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolio } from '../context/PortfolioContext';
import { SplitText } from './SplitText';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceSection: React.FC = () => {
  const { data, lang } = usePortfolio();
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    const rail = railRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      if (rail) {
        gsap.fromTo(
          rail,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 65%',
              end: 'bottom 75%',
              scrub: 0.4,
            },
          }
        );
      }

      gsap.fromTo(
        '.exp-item',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="border-b border-[var(--border)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-8 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono-code text-xs tracking-widest text-[var(--accent)] uppercase">
              05 — {lang === 'ar' ? 'المسيرة المهنية' : 'EXPERIENCE'}
            </div>
            <SplitText
              as="h2"
              text={lang === 'ar' ? 'الخبرات العملية' : 'Career Timeline'}
              className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            />
          </div>
          <p className="max-w-md text-sm text-[var(--text-secondary)]">
            {lang === 'ar'
              ? 'رحلة مستمرة في ضمان جودة تطبيقات الويب والموبايل والأنظمة الخلفية.'
              : 'Track record of elevating product reliability across mobile, web, and backend ecosystems.'}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative space-y-6">
          {/* Hairline vertical guide */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 hidden w-[1px] bg-[var(--border)] md:block"
            style={{ insetInlineStart: '11px' }}
          />
          {/* Scroll-driven accent rail */}
          <div
            ref={railRef}
            aria-hidden="true"
            style={{ insetInlineStart: '11px', transformOrigin: 'top center' }}
            className="absolute top-2 bottom-2 hidden w-[1.5px] bg-[var(--accent)] md:block"
          />

          {data.experiences.map((exp, idx) => (
            <article key={exp.id} className="exp-item relative md:ps-12">
              {/* Node */}
              <div
                aria-hidden="true"
                className="absolute top-7 hidden h-[23px] w-[23px] items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--bg)] md:flex"
                style={{ insetInlineStart: 0 }}
              >
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              </div>

              <div className="editorial-card rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono-code text-xs text-[var(--accent)]">
                        0{idx + 1}
                      </span>
                      <h3 className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                        {exp.role[lang]}
                      </h3>
                      <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 font-mono-code text-[10px] text-[var(--text-secondary)] uppercase">
                        {exp.type[lang]}
                      </span>
                    </div>
                    <div className="mt-1.5 text-sm font-semibold text-[var(--text-secondary)]">
                      {exp.company[lang]}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-1 font-mono-code text-xs text-[var(--text-secondary)] sm:items-end">
                    <span className="text-[var(--text-primary)]">{exp.period[lang]}</span>
                    <span>{exp.location[lang]}</span>
                  </div>
                </div>

                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {exp.bullets[lang].map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
