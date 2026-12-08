import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import type { SkillCategory } from '../types/portfolio';
import { SplitText } from './SplitText';

gsap.registerPlugin(ScrollTrigger);

export const SkillsSection: React.FC = () => {
  const { data, lang } = usePortfolio();
  const visibleSkills = data.skills.filter((s) => s.visible);
  const [activeDiscipline, setActiveDiscipline] = useState<SkillCategory>('testing');
  const containerRef = useRef<HTMLElement>(null);

  const disciplines: {
    id: SkillCategory;
    num: string;
    title: { ar: string; en: string };
    summary: { ar: string; en: string };
    deliverables: { ar: string[]; en: string[] };
  }[] = [
    {
      id: 'testing',
      num: '01',
      title: { ar: 'هندسة الاختبار اليدوي والاستكشافي', en: 'Manual & Exploratory QA' },
      summary: {
        ar: 'تصميم سيناريوهات اختبار شاملة تغطي المسارات الأساسية والحالات الحدية وسهولة الاستخدام.',
        en: 'Architecting comprehensive test matrices covering functional flows, regressions, and edge cases.',
      },
      deliverables: {
        ar: ['خطط اختبار مفصلة', 'تغطية Regression كاملة', 'فحص UI/UX'],
        en: ['Test Matrices', 'Regression Suites', 'UI/UX Audits'],
      },
    },
    {
      id: 'api_db',
      num: '02',
      title: { ar: 'اختبار الـ API وسلامة البيانات', en: 'API & SQL Integrity' },
      summary: {
        ar: 'التحقق من استجابات الخادم عبر Postman وفحص تطابق البيانات مباشرة داخل قواعد البيانات بـ SQL.',
        en: 'Validating backend contracts in Postman and verifying persistent state integrity with SQL queries.',
      },
      deliverables: {
        ar: ['مجموعات Postman', 'فحص Status Codes', 'استعلامات SQL'],
        en: ['Postman Collections', 'Payload & Error Checks', 'SQL Validation'],
      },
    },
    {
      id: 'tools',
      num: '03',
      title: { ar: 'تتبع العيوب والتوافق عبر الأجهزة', en: 'Defect Lifecycle & Devices' },
      summary: {
        ar: 'توثيق الأخطاء بخطوات إعادة إنتاج واضحة في Jira واختبار التوافق على مختلف شاشات iOS و Android.',
        en: 'Actionable Jira defect tracking with clear reproduction steps across iOS, Android, and desktop viewports.',
      },
      deliverables: {
        ar: ['تقارير Jira دقيقة', 'توافق iOS / Android', 'لقطات وأدلة موثقة'],
        en: ['Jira Workflows', 'Cross-Device Matrix', 'Repro Evidence'],
      },
    },
    {
      id: 'methodology',
      num: '04',
      title: { ar: 'منهجية Agile وضمان الإطلاق', en: 'Agile & Release Readiness' },
      summary: {
        ar: 'الاندماج السريع في سباقات Scrum والتعاون المباشر مع المطورين لضمان جودة كل إصدار.',
        en: 'Embedding inside Scrum sprints to validate user stories early and sign off production builds.',
      },
      deliverables: {
        ar: ['اختبارات Smoke قبل الإطلاق', 'مراجعة المتطلبات', 'تعاون Agile'],
        en: ['Pre-release Smoke', 'Spec Reviews', 'Sprint QA Sign-off'],
      },
    },
  ];

  const activeObj = disciplines.find((d) => d.id === activeDiscipline) || disciplines[0];
  const activeSkills = visibleSkills.filter((s) => s.category === activeDiscipline);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={containerRef}
      className="border-b border-[var(--border)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Header */}
        <div className="skill-reveal mb-14 flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-8 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono-code text-xs tracking-widest text-[var(--accent)] uppercase">
              04 — {lang === 'ar' ? 'المهارات والخبرات' : 'SKILLS & EXPERTISE'}
            </div>
            <SplitText
              as="h2"
              text={lang === 'ar' ? 'منظومة ضمان الجودة' : 'Quality Engineering System'}
              className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            />
          </div>
          <p className="max-w-md text-sm text-[var(--text-secondary)]">
            {lang === 'ar'
              ? 'اختر أي مجال لاستعراض الأدوات والمخرجات المرتبطة به.'
              : 'Select any discipline below to inspect its core competencies and QA deliverables.'}
          </p>
        </div>

        {/* Creative Interactive Matrix (No boring progress bars!) */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Interactive Discipline Selector */}
          <div className="skill-reveal divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-6">
            {disciplines.map((disc) => {
              const isSelected = disc.id === activeDiscipline;
              return (
                <button
                  key={disc.id}
                  type="button"
                  onClick={() => setActiveDiscipline(disc.id)}
                  data-cursor="INSPECT"
                  className={`group flex w-full items-center justify-between py-5 text-start transition-colors sm:py-6 ${
                    isSelected ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                  }`}
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span
                      className={`font-mono-code text-xs transition-colors ${
                        isSelected ? 'text-[var(--accent)]' : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {disc.num}
                    </span>
                    <span className="font-display text-lg font-bold tracking-tight transition-transform duration-300 group-hover:translate-x-1.5 sm:text-xl">
                      {disc.title[lang]}
                    </span>
                  </div>
                  <span
                    className={`h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
                      isSelected
                        ? 'scale-125 border-[var(--accent)] bg-[var(--accent)]'
                        : 'border-[var(--border-strong)] bg-transparent'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Active Discipline Visual Blueprint Card */}
          <div className="skill-reveal lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeObj.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between font-mono-code text-xs text-[var(--accent)]">
                    <span>DISCIPLINE — {activeObj.num}</span>
                    <span>ACTIVE SYSTEM</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-[var(--text-primary)]">
                    {activeObj.title[lang]}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {activeObj.summary[lang]}
                  </p>

                  {/* Interactive Skill Nodes */}
                  <div className="mt-7">
                    <div className="mb-3 font-mono-code text-[10px] tracking-widest text-[var(--text-secondary)] uppercase">
                      {lang === 'ar' ? 'المهارات المتخصصة' : 'CORE COMPETENCIES'}
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {activeSkills.map((sk) => (
                        <div
                          key={sk.id}
                          className="group flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                          <span>{sk.name[lang]}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Deliverables Footer */}
                <div className="mt-8 border-t border-[var(--border)] pt-5">
                  <div className="mb-2.5 font-mono-code text-[10px] tracking-widest text-[var(--text-secondary)] uppercase">
                    {lang === 'ar' ? 'المخرجات الرئيسية' : 'KEY DELIVERABLES'}
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {activeObj.deliverables[lang].map((del, i) => (
                      <div
                        key={i}
                        className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono-code text-[11px] text-[var(--text-primary)]"
                      >
                        ✓ {del}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Animated SVG QA Pipeline Flow Diagram */}
        <div className="skill-reveal mt-12 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between font-mono-code text-[11px] tracking-widest uppercase">
            <span className="text-[var(--accent)]">
              {lang === 'ar' ? 'مسار ضمان الجودة' : 'END-TO-END QA PIPELINE'}
            </span>
            <span className="text-[var(--text-secondary)]">5 STAGES</span>
          </div>

          <div className="relative grid gap-4 sm:grid-cols-5">
            {/* Animated connecting SVG pulse line on desktop */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 4"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-5 right-8 left-8 hidden h-[3px] w-[calc(100%-4rem)] sm:block"
            >
              <line x1="0" y1="2" x2="1000" y2="2" stroke="var(--border)" strokeWidth="2" />
              <motion.line
                x1="0"
                y1="2"
                x2="180"
                y2="2"
                stroke="#D97745"
                strokeWidth="3"
                strokeLinecap="round"
                animate={{ x1: [0, 820], x2: [180, 1000] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </svg>

            {[
              { n: '01', ar: 'تحليل المتطلبات', en: 'Spec Review' },
              { n: '02', ar: 'حالات الاختبار', en: 'Test Cases' },
              { n: '03', ar: 'فحص API و SQL', en: 'API & SQL' },
              { n: '04', ar: 'توثيق Jira', en: 'Bug Triage' },
              { n: '05', ar: 'اعتماد الإطلاق', en: 'Sign-Off ✓' },
            ].map((stage) => (
              <div key={stage.n} className="relative z-10 flex flex-col items-start sm:items-center sm:text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--bg)] font-mono-code text-xs font-bold text-[var(--accent)] shadow-md">
                  {stage.n}
                </div>
                <div className="mt-3 text-xs font-bold text-[var(--text-primary)]">
                  {lang === 'ar' ? stage.ar : stage.en}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
