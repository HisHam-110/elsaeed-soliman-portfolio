import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sun, Moon, Languages, ArrowLeft, ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  onNavigate?: (href: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const { data, lang, theme, toggleLang, toggleTheme, activeView, setActiveView } =
    usePortfolio();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { num: '01', href: '#hero', label: { ar: 'الرئيسية', en: 'Hero' } },
    { num: '02', href: '#about', label: { ar: 'نبذة عني', en: 'About Me' } },
    { num: '03', href: '#work', label: { ar: 'الأعمال المختارة', en: 'Selected Work' } },
    { num: '04', href: '#skills', label: { ar: 'المهارات والخبرات', en: 'Skills & Craft' } },
    { num: '05', href: '#experience', label: { ar: 'المسيرة المهنية', en: 'Experience' } },
    { num: '06', href: '#contact', label: { ar: 'تواصل معي', en: 'Contact' } },
  ];

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    if (activeView !== 'portfolio') {
      setActiveView('portfolio');
      window.setTimeout(() => onNavigate?.(href), 120);
    } else {
      onNavigate?.(href);
    }
  };

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-8">
          {/* Brand */}
          <button
            type="button"
            onClick={() => handleLinkClick('#hero')}
            data-cursor="HOME"
            className="group flex items-center gap-3 text-start"
          >
            <span className="h-9 w-9 overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] transition-colors group-hover:border-[var(--accent)]">
              <img
                src={data.profile.avatarUrl}
                alt={data.profile.name[lang]}
                className="h-full w-full object-cover object-[center_16%]"
              />
            </span>
            <div className="hidden leading-tight sm:block">
              <div className="font-display text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase">
                {data.profile.name[lang]}
              </div>
              <div className="font-mono-code text-[10px] text-[var(--text-secondary)]">
                QA / QC ENGINEER
              </div>
            </div>
          </button>

          {/* Center Quick Links (Desktop) */}
          {activeView === 'portfolio' && (
            <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
              {navItems.slice(1).map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleLinkClick(item.href)}
                  className="group relative py-1 font-mono-code text-[11px] tracking-widest text-[var(--text-secondary)] uppercase transition-colors hover:text-[var(--text-primary)]"
                >
                  <span className="text-[var(--accent)] opacity-70">{item.num}.</span>{' '}
                  {item.label[lang]}
                  <span className="absolute right-0 bottom-0 left-0 h-[1px] origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 group-hover:scale-x-100" />
                </button>
              ))}
            </nav>
          )}

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {/* AR / EN */}
            <MagneticButton
              onClick={toggleLang}
              className="editorial-btn h-9 gap-1.5 rounded-full bg-[var(--bg-secondary)] px-3 font-mono-code text-[11px] font-semibold text-[var(--text-primary)]"
              ariaLabel="Toggle Language"
            >
              <Languages size={13} className="text-[var(--accent)]" />
              <span>{lang === 'ar' ? 'EN' : 'AR'}</span>
            </MagneticButton>

            {/* Dark / Light */}
            <MagneticButton
              onClick={toggleTheme}
              className="editorial-btn h-9 w-9 rounded-full bg-[var(--bg-secondary)] text-[var(--text-primary)]"
              ariaLabel="Toggle Theme"
            >
              {theme === 'dark' ? (
                <Sun size={14} className="text-[var(--accent)]" />
              ) : (
                <Moon size={14} className="text-[var(--accent)]" />
              )}
            </MagneticButton>

            {/* Back to Portfolio (only visible when inside hidden Dashboard) */}
            {activeView === 'dashboard' && (
              <MagneticButton
                onClick={() => {
                  setMenuOpen(false);
                  setActiveView('portfolio');
                  window.scrollTo({ top: 0 });
                }}
                className="editorial-btn h-9 gap-1.5 rounded-full bg-[var(--bg-secondary)] px-3.5 font-mono-code text-[11px] font-semibold text-[var(--text-primary)]"
              >
                <ArrowLeft size={13} className={lang === 'ar' ? 'rotate-180' : ''} />
                <span>{lang === 'ar' ? 'عرض الموقع' : 'Portfolio'}</span>
              </MagneticButton>
            )}

            {/* Editorial Menu Trigger */}
            {activeView === 'portfolio' && (
              <MagneticButton
                onClick={() => setMenuOpen((o) => !o)}
                cursorLabel={menuOpen ? 'CLOSE' : 'MENU'}
                className="h-9 rounded-full bg-[var(--accent)] px-4 font-mono-code text-[11px] font-bold tracking-widest text-[#151515] uppercase"
              >
                {menuOpen ? (lang === 'ar' ? 'إغلاق' : 'CLOSE') : lang === 'ar' ? 'القائمة' : 'MENU'}
              </MagneticButton>
            )}
          </div>
        </div>
      </header>

      {/* Full-Screen Animated Editorial Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[var(--bg)] px-6 pt-28 pb-10 sm:px-12"
          >
            <nav className="mx-auto flex w-full max-w-6xl flex-col divide-y divide-[var(--border)]">
              {navItems.map((item, idx) => (
                <motion.button
                  key={item.href}
                  type="button"
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.14 + idx * 0.055, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => handleLinkClick(item.href)}
                  data-cursor="GO"
                  className="group flex items-center justify-between py-4 text-start transition-colors sm:py-5"
                >
                  <div className="flex items-baseline gap-4 sm:gap-8">
                    <span className="font-mono-code text-xs text-[var(--accent)]">{item.num}</span>
                    <span className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[var(--accent)] sm:text-5xl">
                      {item.label[lang]}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={24}
                    className="text-[var(--text-secondary)] transition-transform duration-300 group-hover:rotate-45 group-hover:text-[var(--accent)]"
                  />
                </motion.button>
              ))}
            </nav>

            <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6 font-mono-code text-xs text-[var(--text-secondary)]">
              <span>{data.profile.email}</span>
              <span>{data.profile.location[lang]}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
