import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Bot, Send, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

interface FloatingActionsProps {
  onScrollToTop: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onScrollToTop }) => {
  const { data, lang } = usePortfolio();
  const { profile } = data;

  const [showTop, setShowTop] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      sender: 'bot',
      text:
        lang === 'ar'
          ? 'أهلاً بك! أنا المساعد الذكي لبورتفوليو السعيد سليمان. اسألني عن خبراته، مشاريعه، أو مهاراته في الـ QA!'
          : "Hi! I'm Elsaeed's QA Portfolio Assistant. Ask me about his experience, projects, tools, or availability!",
    },
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setShowTop(y > 280);
      setScrollPct(docH > 0 ? Math.min(1, y / docH) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, chatOpen]);

  const generateReply = (q: string): string => {
    const text = q.toLowerCase();

    if (
      text.includes('project') ||
      text.includes('work') ||
      text.includes('مشاريع') ||
      text.includes('شغل') ||
      text.includes('أعمال')
    ) {
      return lang === 'ar'
        ? `السعيد اختبر ${data.projects.length} مشروعاً فعلياً من أبرزها: رحمة، Future X، شغيل، مُناجاتك، ثراء، حاجات، مدارك، رفيق الدراسة، وألف بلس. تقدر تضغط على أي مشروع في قسم الأعمال لفتحه!`
        : `Elsaeed has tested ${data.projects.length} real products including Rahma, Future X, Shagheel, Munajatuk, Tharaa, Hagat, Madarek, and Alf Plus. Click any card in Selected Work to inspect its QA scope!`;
    }

    if (
      text.includes('skill') ||
      text.includes('tool') ||
      text.includes('postman') ||
      text.includes('sql') ||
      text.includes('jira') ||
      text.includes('مهار') ||
      text.includes('أدوات')
    ) {
      return lang === 'ar'
        ? 'أبرز مهاراته: الاختبار اليدوي (Manual Testing)، اختبار API عبر Postman، التحقق من قواعد البيانات بـ SQL، تتبع العيوب في Jira، اختبارات التراجع (Regression)، والتوافق عبر أجهزة iOS & Android ضمن Agile/Scrum.'
        : 'Core skills: Manual & Exploratory Testing, API Testing (Postman), SQL Database Validation, Jira & Bug Tracking, Regression Testing, Cross-Device QA (iOS/Android), and Agile/Scrum.';
    }

    if (
      text.includes('exp') ||
      text.includes('company') ||
      text.includes('tharad') ||
      text.includes('hafah') ||
      text.includes('خبر') ||
      text.includes('شرك')
    ) {
      return lang === 'ar'
        ? 'يعمل حالياً كـ Software Tester في Tharad Tech، ومهندس QA/QC لتطبيق مُناجاتك، وعمل عن بُعد مع شركة حافة (Hafah) بالسعودية في اختبار تطبيقات الويب والموبايل والـ API.'
        : 'Elsaeed currently works as a Software Tester at Tharad Tech and QA/QC Engineer for Munajatuk App, alongside remote QA/QC experience with Hafah (Saudi Arabia).';
    }

    if (
      text.includes('contact') ||
      text.includes('hire') ||
      text.includes('whats') ||
      text.includes('email') ||
      text.includes('تواصل') ||
      text.includes('واتس') ||
      text.includes('رقم')
    ) {
      return lang === 'ar'
        ? `تقدر تتواصل معه مباشرة عبر زر الواتساب بجانبي (${profile.phone}) أو على الإيميل: ${profile.email}`
        : `You can reach him directly via the WhatsApp button right here (${profile.phone}) or email: ${profile.email}`;
    }

    if (text.includes('cv') || text.includes('resume') || text.includes('سيرة')) {
      return lang === 'ar'
        ? 'يمكنك تحميل السيرة الذاتية PDF مباشرة من الزر الموجود في أعلى الصفحة الرئيسية!'
        : 'You can download his latest CV PDF directly from the "Download Resume" button in the Hero section!';
    }

    return lang === 'ar'
      ? 'سعيد بمساعدتك! اسألني عن: المشاريع، المهارات والأدوات، الخبرات، أو طرق التواصل والواتساب.'
      : 'Happy to help! Try asking about his Projects, Skills & Tools, Experience, or Contact info.';
  };

  const sendMessage = (customText?: string) => {
    const content = (customText ?? input).trim();
    if (!content) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: content,
    };
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      text: generateReply(content),
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    if (!customText) setInput('');
  };

  const quickPrompts =
    lang === 'ar'
      ? ['المشاريع', 'المهارات', 'الخبرات', 'التواصل']
      : ['Projects', 'Skills', 'Experience', 'Contact'];

  const waNumber = profile.phone.replace(/[^0-9]/g, '');
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scrollPct);

  return (
    <div className="fixed right-5 bottom-5 z-[60] flex flex-col items-end gap-3">
      {/* Chatbot Popup Window */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mb-1 flex h-[390px] w-[min(340px,calc(100vw-40px))] flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg)] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-[#151515]">
                  <Bot size={16} />
                </span>
                <div>
                  <div className="text-xs font-bold text-[var(--text-primary)]">
                    {lang === 'ar' ? 'مساعد السعيد الذكي' : 'Elsaeed QA Assistant'}
                  </div>
                  <div className="flex items-center gap-1.5 font-mono-code text-[10px] text-[var(--accent)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    <span>ONLINE</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                aria-label="Close chat"
              >
                <X size={14} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs leading-relaxed">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 ${
                      m.sender === 'user'
                        ? 'bg-[var(--accent)] font-semibold text-[#151515]'
                        : 'border border-[var(--border)] bg-[var(--bg)] text-[var(--text-primary)]'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Suggestion Chips */}
            <div className="flex flex-wrap gap-1.5 border-t border-[var(--border)] bg-[var(--bg)]/50 px-3 py-2">
              {quickPrompts.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendMessage(chip)}
                  className="rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono-code text-[10px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="flex items-center gap-2 border-t border-[var(--border)] bg-[var(--bg)] p-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={lang === 'ar' ? 'اكتب سؤالك هنا...' : 'Ask about Elsaeed...'}
                className="flex-1 bg-transparent px-2 text-xs text-[var(--text-primary)] outline-none placeholder:text-[var(--text-secondary)]"
              />
              <button
                type="submit"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-[#151515] transition-transform hover:scale-105"
                aria-label="Send message"
              >
                <Send size={13} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom-Right Floating Action Stack */}
      <div className="flex flex-col items-center gap-2.5">
        {/* 1. Scroll to Top with Progress Ring */}
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.7, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, y: 10 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={onScrollToTop}
              data-cursor="TOP"
              className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-xl"
              aria-label={lang === 'ar' ? 'العودة للأعلى' : 'Scroll to top'}
              title={lang === 'ar' ? 'العودة للأعلى' : 'Scroll to top'}
            >
              <svg className="absolute inset-0 h-11 w-11 -rotate-90" viewBox="0 0 44 44">
                <circle
                  cx="22"
                  cy="22"
                  r={radius}
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="2"
                />
                <circle
                  cx="22"
                  cy="22"
                  r={radius}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                />
              </svg>
              <ArrowUp size={16} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* 2. WhatsApp Button */}
        <motion.a
          href={`https://wa.me/${waNumber}`}
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          data-cursor="WHATSAPP"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#25D366]/50 bg-[#25D366] text-[#111412] shadow-xl transition-shadow hover:shadow-[0_0_20px_rgba(37,211,102,0.45)]"
          aria-label="WhatsApp"
          title={lang === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
            <path d="M12.03 2a9.95 9.95 0 0 0-8.49 15.17L2 22l4.98-1.48A9.96 9.96 0 1 0 12.03 2zm5.82 14.12c-.25.7-1.43 1.34-1.99 1.41-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.08.13.08.73-.17 1.43z" />
          </svg>
        </motion.a>

        {/* 3. Chatbot Toggle Button */}
        <motion.button
          type="button"
          onClick={() => setChatOpen((o) => !o)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          data-cursor="CHAT"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--accent)] text-[#151515] shadow-2xl"
          aria-label={lang === 'ar' ? 'فتح الشات بوت' : 'Open Assistant'}
          title={lang === 'ar' ? 'اسأل المساعد الذكي' : 'Ask QA Assistant'}
        >
          {chatOpen ? <X size={19} /> : <Bot size={20} />}
        </motion.button>
      </div>
    </div>
  );
};
