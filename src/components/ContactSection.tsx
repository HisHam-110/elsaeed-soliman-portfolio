import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowUpLeft, CheckCircle2, Send } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SplitText } from './SplitText';
import { MagneticButton } from './MagneticButton';

export const ContactSection: React.FC = () => {
  const { data, lang, addMessage } = usePortfolio();
  const { profile } = data;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject =
      subject.trim() || (lang === 'ar' ? 'رسالة من البورتفوليو' : 'Portfolio Inquiry');
    const cleanMessage = message.trim();

    // Save to CMS Inbox as well
    addMessage({
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage,
    });

    // Open Gmail compose pre-filled with the form details
    const bodyText = `${cleanMessage}\n\n---\n${
      lang === 'ar' ? 'الاسم' : 'From'
    }: ${cleanName}\n${lang === 'ar' ? 'البريد' : 'Email'}: ${cleanEmail}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      profile.email
    )}&su=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(bodyText)}`;
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');

    setSent(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    window.setTimeout(() => setSent(false), 4500);
  };

  const socialLinks = [
    {
      label: lang === 'ar' ? 'البريد الإلكتروني' : 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      label: lang === 'ar' ? 'الهاتف' : 'Phone',
      value: profile.phone,
      href: `tel:${profile.phone}`,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/saeedsoliman',
      href: profile.linkedin,
    },
  ];

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Index */}
        <div className="mb-12 flex items-center justify-between border-b border-[var(--border)] pb-4 font-mono-code text-xs tracking-widest uppercase">
          <span className="text-[var(--accent)]">06 — {lang === 'ar' ? 'تواصل معي' : 'CONTACT'}</span>
          <span className="text-[var(--text-secondary)]">
            {lang === 'ar' ? 'متاح للعمل' : 'START A CONVERSATION'}
          </span>
        </div>

        {/* Immersive Oversized CTA */}
        <div className="mb-16">
          <SplitText
            as="h2"
            text={
              lang === 'ar'
                ? 'لنبنِ منتجاً برمجياً خالياً من العيوب معاً.'
                : "LET'S SHIP SOMETHING ROCK-SOLID TOGETHER."
            }
            className={`font-display text-2xl font-extrabold text-[var(--text-primary)] sm:text-4xl lg:text-5xl ${
              lang === 'ar' ? 'leading-[1.24]' : 'leading-[1.1]'
            }`}
          />
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Animated Social & Direct Links */}
          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-5">
            {socialLinks.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                data-cursor="OPEN"
                className="group flex items-center justify-between py-6 transition-colors"
              >
                <div>
                  <div className="font-mono-code text-[11px] tracking-widest text-[var(--text-secondary)] uppercase">
                    {item.label}
                  </div>
                  <div className="mt-1 font-display text-lg font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)] sm:text-xl">
                    {item.value}
                  </div>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-primary)] transition-all duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[#151515]">
                  <ArrowIcon size={16} />
                </span>
              </a>
            ))}

            <div className="py-6">
              <div className="font-mono-code text-[11px] tracking-widest text-[var(--text-secondary)] uppercase">
                {lang === 'ar' ? 'الموقع الحالي' : 'BASED IN'}
              </div>
              <div className="mt-1 font-display text-lg font-semibold text-[var(--text-primary)]">
                {profile.location[lang]}
              </div>
            </div>
          </div>

          {/* Minimal Editorial Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block font-mono-code text-[11px] tracking-wider text-[var(--text-secondary)] uppercase">
                  {lang === 'ar' ? 'الاسم الكامل' : 'Your Name'}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'ar' ? 'أحمد منصور' : 'Ahmed Mansour'}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent)]"
                />
              </div>
              <div>
                <label className="mb-2 block font-mono-code text-[11px] tracking-wider text-[var(--text-secondary)] uppercase">
                  {lang === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent)]"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-2 block font-mono-code text-[11px] tracking-wider text-[var(--text-secondary)] uppercase">
                {lang === 'ar' ? 'الموضوع' : 'Subject'}
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={
                  lang === 'ar' ? 'فرصة عمل / مراجعة جودة' : 'QA Role / Product Audit'
                }
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent)]"
              />
            </div>

            <div className="mt-4">
              <label className="mb-2 block font-mono-code text-[11px] tracking-wider text-[var(--text-secondary)] uppercase">
                {lang === 'ar' ? 'الرسالة' : 'Message'}
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === 'ar'
                    ? 'حدثني عن منتجك أو فرص العمل المتاحة...'
                    : 'Tell me about your product, timeline, or QA needs...'
                }
                className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent)]"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <MagneticButton
                type="submit"
                cursorLabel="SEND"
                className="gap-2 rounded-full bg-[var(--accent)] px-7 py-3.5 text-sm font-bold text-[#151515] transition-colors hover:bg-[var(--accent-hover)]"
              >
                <Send size={15} />
                <span>{lang === 'ar' ? 'إرسال الرسالة' : 'Send Message'}</span>
              </MagneticButton>

              {sent && (
                <motion.span
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3.5 py-1.5 font-mono-code text-xs text-[var(--accent)]"
                >
                  <CheckCircle2 size={14} />
                  <span>
                    {lang === 'ar'
                      ? 'تم فتح Gmail بالرسالة وحفظ نسخة!'
                      : 'Opened Gmail with your message!'}
                  </span>
                </motion.span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
