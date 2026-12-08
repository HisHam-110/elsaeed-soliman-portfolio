import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolio } from '../context/PortfolioContext';
import { SplitText } from './SplitText';
import { QALiveAudit } from './QALiveAudit';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const { data, lang } = usePortfolio();
  const { profile } = data;
  const sectionRef = useRef<HTMLElement>(null);

  const stats = [
    {
      num: 2,
      suffix: '+',
      label: lang === 'ar' ? 'سنوات من الخبرة العملية' : 'Years of QA/QC Craft',
    },
    {
      num: 14,
      suffix: '',
      label: lang === 'ar' ? 'منتجاً رقمياً تم اختبارها' : 'Shipped & Tested Products',
    },
    {
      num: 1200,
      suffix: '+',
      label: lang === 'ar' ? 'حالة اختبار موثقة' : 'Test Cases Executed',
    },
    {
      num: 99.4,
      suffix: '%',
      decimals: 1,
      label: lang === 'ar' ? 'معدل استقرار الإصدارات' : 'Release Stability Rate',
    },
  ];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            once: true,
          },
        }
      );

      // Animated count-up statistics
      el.querySelectorAll<HTMLElement>('.stat-counter').forEach((counter) => {
        const target = parseFloat(counter.dataset.target || '0');
        const decimals = parseInt(counter.dataset.decimals || '0', 10);
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: counter,
            start: 'top 86%',
            once: true,
          },
          onUpdate: () => {
            counter.textContent =
              decimals > 0
                ? obj.val.toFixed(decimals)
                : Math.round(obj.val).toLocaleString();
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="border-b border-[var(--border)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Index Header */}
        <div className="about-reveal mb-14 flex items-center justify-between border-b border-[var(--border)] pb-4 font-mono-code text-xs tracking-widest uppercase">
          <span className="text-[var(--accent)]">02 — {lang === 'ar' ? 'نبذة عني' : 'ABOUT ME'}</span>
          <span className="text-[var(--text-secondary)]">
            {lang === 'ar' ? 'فلسفة الجودة' : 'PHILOSOPHY & METRICS'}
          </span>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SplitText
              as="h2"
              text={
                lang === 'ar'
                  ? 'الجودة ليست مرحلة أخيرة، بل أسلوب تفكير.'
                  : 'Quality is not a final checkpoint — it is an engineering mindset.'
              }
              className={`font-display text-2xl font-bold text-[var(--text-primary)] sm:text-4xl ${
                lang === 'ar' ? 'leading-[1.28]' : 'leading-[1.14]'
              }`}
            />
          </div>

          <div className="lg:col-span-7">
            <p className="about-reveal text-base leading-relaxed text-[var(--text-primary)] sm:text-lg">
              {profile.summary[lang]}
            </p>

            <div className="about-reveal mt-8 grid gap-6 border-t border-[var(--border)] pt-8 sm:grid-cols-2">
              <div>
                <div className="font-mono-code text-[11px] tracking-widest text-[var(--accent)] uppercase">
                  {lang === 'ar' ? 'منهجية العمل' : 'APPROACH'}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {lang === 'ar'
                    ? 'الجمع بين الاختبار اليدوي الاستكشافي وفحص واجهات البرمجة عبر Postman واستعلامات SQL لاكتشاف العيوب من جذورها.'
                    : 'Combining exploratory manual testing with deep Postman API verification and SQL database validation to catch defects at the root.'}
                </p>
              </div>
              <div>
                <div className="font-mono-code text-[11px] tracking-widest text-[var(--accent)] uppercase">
                  {lang === 'ar' ? 'اللغات والتعاون' : 'COLLABORATION'}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {lang === 'ar'
                    ? 'عمل مرن مع فرق التطوير بنظام Agile/Scrum باللغتين العربية والإنجليزية لتقليص دورة الإصلاح وتسريع الإطلاق.'
                    : 'Seamless collaboration with Agile/Scrum engineering teams in both Arabic & English, turning vague bug reports into actionable fixes.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Live QA Self-Audit */}
        <div className="about-reveal">
          <QALiveAudit />
        </div>

        {/* Animated Editorial Statistics */}
        <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--border)] lg:grid-cols-4">
          {stats.map((st, idx) => (
            <div
              key={idx}
              className="about-reveal flex flex-col justify-between bg-[var(--bg-secondary)] p-6 sm:p-8"
            >
              <div className="font-mono-code text-[11px] text-[var(--text-secondary)]">
                0{idx + 1}
              </div>
              <div className="mt-6 font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                <span
                  className="stat-counter"
                  data-target={st.num}
                  data-decimals={st.decimals || 0}
                >
                  {st.num}
                </span>
                <span className="text-[var(--accent)]">{st.suffix}</span>
              </div>
              <div className="mt-2 text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
                {st.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
