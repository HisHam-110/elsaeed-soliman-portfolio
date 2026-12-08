import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ArrowUpLeft, CheckCircle2, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { SplitText } from './SplitText';

gsap.registerPlugin(ScrollTrigger);

export const ProjectsSection: React.FC = () => {
  const { data, lang } = usePortfolio();
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  const categories: { id: 'all' | ProjectCategory; label: { ar: string; en: string } }[] = [
    { id: 'all', label: { ar: 'الكل', en: 'All Work' } },
    { id: 'mobile', label: { ar: 'تطبيقات موبايل', en: 'Mobile' } },
    { id: 'web', label: { ar: 'منصات ويب', en: 'Web & Fintech' } },
    { id: 'healthcare', label: { ar: 'رعاية صحية', en: 'Healthcare' } },
    { id: 'ai', label: { ar: 'ذكاء اصطناعي', en: 'AI' } },
    { id: 'edtech', label: { ar: 'تعليم إلكتروني', en: 'EdTech' } },
  ];

  const getCount = (id: 'all' | ProjectCategory) =>
    id === 'all' ? data.projects.length : data.projects.filter((p) => p.category === id).length;

  const filtered =
    filter === 'all' ? data.projects : data.projects.filter((p) => p.category === filter);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.work-card',
        { y: 32, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.75,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [filter]);

  // Interactive 3D tilt + spotlight sheen on each project card
  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -5;
    const ry = ((x / rect.width) - 0.5) * 5;
    card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
    const sheen = card.querySelector<HTMLElement>('.card-sheen');
    if (sheen) {
      sheen.style.background = `radial-gradient(circle 220px at ${x}px ${y}px, rgba(217, 119, 69, 0.14), transparent 70%)`;
      sheen.style.opacity = '1';
    }
  };

  const handleCardLeave = (e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    const sheen = card.querySelector<HTMLElement>('.card-sheen');
    if (sheen) sheen.style.opacity = '0';
  };

  const getVisualMotif = (cat: ProjectCategory, idx: number) => {
    const motifs: Record<ProjectCategory, string> = {
      mobile: 'MOBILE QA',
      healthcare: 'HEALTHCARE',
      ai: 'AI PLATFORM',
      edtech: 'EDTECH',
      web: 'WEB & FINTECH',
    };
    const num = String(idx + 1).padStart(2, '0');
    return `${num} / ${motifs[cat]}`;
  };

  return (
    <section id="work" className="border-b border-[var(--border)] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[var(--border)] pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono-code text-xs tracking-widest text-[var(--accent)] uppercase">
              03 — {lang === 'ar' ? 'الأعمال المختارة' : 'SELECTED WORK'}
            </div>
            <SplitText
              as="h2"
              text={lang === 'ar' ? 'مشاريع تم اختبارها وإطلاقها' : 'Shipped & Verified Products'}
              className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            />
          </div>

          {/* Animated Filter Pills with sliding layoutId indicator */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFilter(cat.id)}
                  data-cursor="FILTER"
                  className={`relative rounded-full border px-4 py-2 font-mono-code text-[11px] tracking-wider uppercase transition-colors ${
                    active
                      ? 'border-[var(--accent)] font-bold text-[#151515]'
                      : 'border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="workFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[var(--accent)]"
                    />
                  )}
                  <span className="relative z-10">
                    {cat.label[lang]} ({getCount(cat.id)})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced 3-Column Editorial Showcase Grid */}
        <div ref={gridRef} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((proj, idx) => (
            <article
              key={proj.id}
              onClick={() => setSelected(proj)}
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              data-cursor="VIEW"
              style={{ transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.35s ease' }}
              className="work-card editorial-card group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl p-5 will-change-transform"
            >
              {/* Reactive mouse spotlight sheen */}
              <div
                aria-hidden="true"
                className="card-sheen pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
              />

              {/* Project Image Preview */}
              <div>
                <div className="relative mb-5 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
                  {proj.imageUrl ? (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg)]">
                      <img
                        src={proj.imageUrl}
                        alt={proj.title[lang]}
                        loading="lazy"
                        className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-105 ${
                          proj.imageUrl.endsWith('.svg')
                            ? 'object-contain p-8'
                            : 'object-cover'
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151515]/85 via-[#151515]/15 to-transparent"
                      />
                      <div className="absolute right-3.5 bottom-2.5 left-3.5 flex items-center justify-between font-mono-code text-[10px] tracking-widest text-[#F1EFE9]/90 uppercase">
                        <span>{getVisualMotif(proj.category, idx)}</span>
                        <span className="text-[var(--accent)]">{proj.period}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="relative aspect-[16/10] p-5">
                      <div className="flex items-center justify-between font-mono-code text-[10px] text-[var(--text-secondary)]">
                        <span>{getVisualMotif(proj.category, idx)}</span>
                        <span className="text-[var(--accent)]">{proj.period}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Title & Subtitle */}
                <h3 className="font-display text-base font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)] sm:text-lg">
                  {proj.title[lang]}
                </h3>
                <div className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                  {proj.subtitle[lang]}
                </div>
                <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {proj.description[lang]}
                </p>
              </div>

              {/* Footer */}
              <div className="relative z-10 mt-5 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {proj.tools.slice(0, 2).map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 font-mono-code text-[10px] text-[var(--text-secondary)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-primary)] transition-all duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[#151515]">
                  <ArrowIcon size={14} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Drawer Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-6 shadow-2xl sm:p-10"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                data-cursor="CLOSE"
                className="absolute top-5 inset-inline-end-5 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text-primary)] hover:border-[var(--accent)]"
                aria-label="Close modal"
              >
                <X size={17} />
              </button>

              <div className="font-mono-code text-xs tracking-widest text-[var(--accent)] uppercase">
                {selected.period} • {selected.category}
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {selected.title[lang]}
              </h3>
              <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                {selected.subtitle[lang]}
              </p>

              <p className="mt-5 text-sm leading-7 text-[var(--text-primary)]/90">
                {selected.description[lang]}
              </p>

              <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-5">
                <div className="mb-3 font-mono-code text-[11px] tracking-widest text-[var(--accent)] uppercase">
                  {lang === 'ar' ? 'نطاق الاختبار والنتائج' : 'QA SCOPE & VERIFICATION'}
                </div>
                <ul className="space-y-3">
                  {selected.highlights[lang].map((hl, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {selected.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-mono-code text-[11px] text-[var(--text-primary)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {selected.url && (
                  <a
                    href={selected.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-bold text-[#151515] transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    <span>{lang === 'ar' ? 'زيارة الموقع الرسمي' : 'Visit Live Website'}</span>
                    <ArrowIcon size={14} />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
