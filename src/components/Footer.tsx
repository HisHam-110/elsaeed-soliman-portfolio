import React, { useEffect, useRef, useState } from 'react';
import { ScanEye } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface FooterProps {
  onSecretTrigger?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSecretTrigger }) => {
  const { data, lang } = usePortfolio();
  const [xray, setXray] = useState(false);
  const clicksRef = useRef(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (xray) {
      document.documentElement.dataset.qaXray = 'true';
    } else {
      delete document.documentElement.dataset.qaXray;
    }
    return () => {
      delete document.documentElement.dataset.qaXray;
    };
  }, [xray]);

  const handleCopyrightClick = () => {
    clicksRef.current += 1;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (clicksRef.current >= 5) {
      clicksRef.current = 0;
      onSecretTrigger?.();
      return;
    }
    timerRef.current = window.setTimeout(() => {
      clicksRef.current = 0;
    }, 1500);
  };

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 font-mono-code text-xs text-[var(--text-secondary)] sm:flex-row sm:px-8">
        <div onClick={handleCopyrightClick} className="select-none">
          © {new Date().getFullYear()} {data.profile.name[lang]} —{' '}
          {lang === 'ar' ? 'جميع الحقوق محفوظة' : 'ALL RIGHTS RESERVED'}
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setXray((v) => !v)}
            data-cursor="X-RAY"
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
              xray
                ? 'border-[var(--accent)] bg-[var(--accent)] text-[#151515]'
                : 'border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]'
            }`}
            title={lang === 'ar' ? 'وضع فحص التصميم (QA X-Ray)' : 'Toggle QA X-Ray Layout Grid'}
          >
            <ScanEye size={13} />
            <span>{lang === 'ar' ? 'وضع X-RAY' : 'QA X-RAY'}</span>
          </button>

          <span>QA/QC ENGINEER • CAIRO, EGYPT</span>
        </div>
      </div>
    </footer>
  );
};
