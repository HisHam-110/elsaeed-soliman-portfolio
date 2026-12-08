import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Eye, EyeOff, ShieldAlert, X, ArrowRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import {
  getRemainingAttempts,
  getRemainingLockSeconds,
  verifyDashboardPassword,
} from '../utils/auth';

interface DashboardAuthModalProps {
  open: boolean;
  onClose: () => void;
  onAuthenticated: () => void;
}

export const DashboardAuthModal: React.FC<DashboardAuthModalProps> = ({
  open,
  onClose,
  onAuthenticated,
}) => {
  const { lang } = usePortfolio();
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lockSeconds, setLockSeconds] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!open) {
      setPassword('');
      setError(null);
      return;
    }
    setLockSeconds(getRemainingLockSeconds());
  }, [open]);

  useEffect(() => {
    if (lockSeconds <= 0) return;
    const timer = window.setInterval(() => {
      const rem = getRemainingLockSeconds();
      setLockSeconds(rem);
      if (rem <= 0) {
        setError(null);
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [lockSeconds]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (lockSeconds > 0 || !password || submitting) return;

    setSubmitting(true);
    setError(null);

    try {
      const res = await verifyDashboardPassword(password);
      if (res.ok) {
        setPassword('');
        onAuthenticated();
      } else if (res.lockedSeconds > 0) {
        setLockSeconds(res.lockedSeconds);
        setError(
          lang === 'ar'
            ? `تم قفل الدخول مؤقتاً للحماية (${res.lockedSeconds} ثانية)`
            : `Too many attempts. Locked for ${res.lockedSeconds}s`
        );
      } else {
        const rem = res.remainingAttempts ?? getRemainingAttempts();
        setError(
          lang === 'ar'
            ? `كلمة المرور غير صحيحة — متبقي ${rem} محاولات`
            : `Incorrect password — ${rem} attempts remaining`
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[105] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 inset-inline-end-4 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
              aria-label="Close"
            >
              <X size={16} />
            </button>

            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)]">
              <Lock size={20} />
            </div>

            <div className="font-mono-code text-[11px] tracking-widest text-[var(--accent)] uppercase">
              {lang === 'ar' ? 'منطقة محمية — PBKDF2' : 'PROTECTED ACCESS — PBKDF2'}
            </div>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)]">
              {lang === 'ar' ? 'دخول لوحة التحكم' : 'Unlock Dashboard'}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              {lang === 'ar'
                ? 'أدخل كلمة المرور للوصول إلى إدارة المحتوى. يتم حظر المحاولات المتكررة تلقائياً.'
                : 'Enter your passphrase to access the private CMS. Brute-force lockout is active.'}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  autoFocus
                  disabled={lockSeconds > 0 || submitting}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={lang === 'ar' ? 'كلمة المرور' : 'Enter passphrase'}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 pe-11 font-mono-code text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent)] disabled:opacity-50"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((s) => !s)}
                  className="absolute top-1/2 inset-inline-end-3 -translate-y-1/2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  aria-label="Toggle password visibility"
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3.5 py-2.5 text-xs font-semibold text-[var(--accent)]">
                  <ShieldAlert size={15} className="shrink-0" />
                  <span>
                    {lockSeconds > 0
                      ? lang === 'ar'
                        ? `النظام مقفل مؤقتاً — انتظر ${lockSeconds} ثانية`
                        : `Locked — retry in ${lockSeconds}s`
                      : error}
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={lockSeconds > 0 || !password || submitting}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-bold text-[#151515] transition-opacity hover:bg-[var(--accent-hover)] disabled:opacity-45"
              >
                <span>
                  {submitting
                    ? lang === 'ar'
                      ? 'جاري التحقق...'
                      : 'Verifying...'
                    : lang === 'ar'
                    ? 'فتح لوحة التحكم'
                    : 'Unlock CMS'}
                </span>
                <ArrowRight size={16} className={lang === 'ar' ? 'rotate-180' : ''} />
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
