import React from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';

export const QAMarquee: React.FC = () => {
  const { lang } = usePortfolio();

  const items =
    lang === 'ar'
      ? [
          'اختبار يدوي دقيق',
          'POSTMAN API 200 OK',
          'سلامة قواعد البيانات SQL',
          'تتبع العيوب JIRA',
          'اختبار التراجع REGRESSION',
          'توافق iOS & ANDROID',
          'منهجية AGILE / SCRUM',
          'إطلاقات خالية من الأخطاء',
        ]
      : [
          'MANUAL & EXPLORATORY QA',
          'POSTMAN API 200 OK',
          'SQL DATA INTEGRITY',
          'JIRA DEFECT LIFECYCLE',
          'REGRESSION SUITES',
          'CROSS-DEVICE iOS & ANDROID',
          'AGILE / SCRUM SPRINTS',
          'ZERO-DEFECT RELEASES',
        ];

  const track = [...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--bg-secondary)] py-3.5 select-none"
    >
      <motion.div
        animate={{ x: lang === 'ar' ? ['0%', '50%'] : ['0%', '-50%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="flex w-max items-center gap-8 whitespace-nowrap"
      >
        {track.map((label, idx) => (
          <div key={idx} className="flex items-center gap-8">
            <span className="font-mono-code text-[11px] font-semibold tracking-[0.2em] text-[var(--text-secondary)] uppercase">
              {label}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-[var(--accent)]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};
