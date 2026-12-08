import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart3,
  User,
  FolderKanban,
  Briefcase,
  Sliders,
  Inbox,
  Sparkles,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  Check,
  Download,
  RotateCcw,
  Mail,
  Upload,
  CheckCircle2,
  ShieldCheck,
  Lock,
  KeyRound,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import type { ProjectCategory, SkillCategory } from '../types/portfolio';
import { InteractivePortrait } from './InteractivePortrait';
import {
  changeDashboardPassword,
  evaluatePasswordStrength,
  lockDashboardSession,
} from '../utils/auth';

type TabId =
  | 'overview'
  | 'profile'
  | 'projects'
  | 'experience'
  | 'skills'
  | 'inbox'
  | 'portrait'
  | 'security';

export const Dashboard: React.FC = () => {
  const {
    data,
    lang,
    setActiveView,
    updateProfile,
    addProject,
    deleteProject,
    addExperience,
    deleteExperience,
    addSkill,
    updateSkill,
    deleteSkill,
    markMessageRead,
    deleteMessage,
    updatePortraitSettings,
    resetToDefaults,
    unreadCount,
  } = usePortfolio();

  const [tab, setTab] = useState<TabId>('overview');
  const [toast, setToast] = useState<string | null>(null);

  // New project form state
  const [projTitleAr, setProjTitleAr] = useState('');
  const [projTitleEn, setProjTitleEn] = useState('');
  const [projSubAr, setProjSubAr] = useState('');
  const [projSubEn, setProjSubEn] = useState('');
  const [projCat, setProjCat] = useState<ProjectCategory>('mobile');
  const [projPeriod, setProjPeriod] = useState('2026');
  const [projDescAr, setProjDescAr] = useState('');
  const [projDescEn, setProjDescEn] = useState('');
  const [projTools, setProjTools] = useState('Postman, Jira, Manual Testing');

  // New experience form state
  const [expRoleAr, setExpRoleAr] = useState('');
  const [expRoleEn, setExpRoleEn] = useState('');
  const [expCompAr, setExpCompAr] = useState('');
  const [expCompEn, setExpCompEn] = useState('');
  const [expPeriodAr, setExpPeriodAr] = useState('');
  const [expPeriodEn, setExpPeriodEn] = useState('');
  const [expLocAr] = useState('القاهرة، مصر');
  const [expLocEn] = useState('Cairo, Egypt');
  const [expBulletAr, setExpBulletAr] = useState('');
  const [expBulletEn, setExpBulletEn] = useState('');

  // New skill form state
  const [skillAr, setSkillAr] = useState('');
  const [skillEn, setSkillEn] = useState('');
  const [skillCat, setSkillCat] = useState<SkillCategory>('testing');
  const [skillLevel, setSkillLevel] = useState(85);

  // Change password state
  const [curPw, setCurPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [pwStatus, setPwStatus] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const [pwSaving, setPwSaving] = useState(false);

  const pwStrength = evaluatePasswordStrength(newPw);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2800);
  };

  const tabs: { id: TabId; label: { ar: string; en: string }; icon: React.ReactNode; badge?: number }[] =
    [
      { id: 'overview', label: { ar: 'نظرة عامة', en: 'Overview' }, icon: <BarChart3 size={16} /> },
      { id: 'profile', label: { ar: 'الملف الشخصي', en: 'Profile' }, icon: <User size={16} /> },
      {
        id: 'projects',
        label: { ar: 'المشاريع', en: 'Projects' },
        icon: <FolderKanban size={16} />,
        badge: data.projects.length,
      },
      {
        id: 'experience',
        label: { ar: 'الخبرات', en: 'Experience' },
        icon: <Briefcase size={16} />,
        badge: data.experiences.length,
      },
      { id: 'skills', label: { ar: 'المهارات', en: 'Skills' }, icon: <Sliders size={16} /> },
      {
        id: 'inbox',
        label: { ar: 'الرسائل', en: 'Inbox' },
        icon: <Inbox size={16} />,
        badge: unreadCount > 0 ? unreadCount : undefined,
      },
      {
        id: 'portrait',
        label: { ar: 'أنميشن الصورة', en: 'Portrait Studio' },
        icon: <Sparkles size={16} />,
      },
      {
        id: 'security',
        label: { ar: 'الأمان وكلمة المرور', en: 'Security & Password' },
        icon: <ShieldCheck size={16} />,
      },
    ];

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateProfile({ avatarUrl: reader.result });
        notify(lang === 'ar' ? 'تم تحديث الصورة بنجاح!' : 'Portrait photo updated!');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'elsaeed-portfolio-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    notify(lang === 'ar' ? 'تم تصدير نسخة احتياطية JSON' : 'Exported JSON backup');
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitleEn.trim() && !projTitleAr.trim()) return;
    addProject({
      title: { ar: projTitleAr || projTitleEn, en: projTitleEn || projTitleAr },
      subtitle: {
        ar: projSubAr || projSubEn || 'مشروع ضمان جودة',
        en: projSubEn || projSubAr || 'QA Project',
      },
      category: projCat,
      period: projPeriod || '2026',
      description: {
        ar: projDescAr || projDescEn || 'اختبار شامل للوظائف والتوافق قبل الإطلاق.',
        en: projDescEn || projDescAr || 'End-to-end functional and regression QA coverage.',
      },
      highlights: {
        ar: ['تنفيذ اختبارات وظيفية وتراجع شاملة.', 'توثيق الأخطاء والتحقق من الإصلاحات في Jira.'],
        en: ['Executed comprehensive functional and regression test suites.', 'Tracked defects and verified fixes in Jira.'],
      },
      tools: projTools
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      metrics: { ar: 'إطلاق مستقر 100%', en: '100% Release Stability' },
      featured: true,
    });
    setProjTitleAr('');
    setProjTitleEn('');
    setProjSubAr('');
    setProjSubEn('');
    setProjDescAr('');
    setProjDescEn('');
    notify(lang === 'ar' ? 'تمت إضافة المشروع إلى البورتفوليو!' : 'Project added to live portfolio!');
  };

  const handleAddExperience = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expRoleEn.trim() && !expRoleAr.trim()) return;
    addExperience({
      role: { ar: expRoleAr || expRoleEn, en: expRoleEn || expRoleAr },
      company: { ar: expCompAr || expCompEn, en: expCompEn || expCompAr },
      period: { ar: expPeriodAr || expPeriodEn || '2026 – الآن', en: expPeriodEn || expPeriodAr || '2026 – Present' },
      location: { ar: expLocAr, en: expLocEn },
      type: { ar: 'ضمان جودة', en: 'QA/QC' },
      bullets: {
        ar: expBulletAr ? expBulletAr.split('\n').filter(Boolean) : ['تنفيذ اختبارات الجودة وضمان استقرار الإصدارات.'],
        en: expBulletEn ? expBulletEn.split('\n').filter(Boolean) : ['Executed QA test suites and ensured release quality.'],
      },
    });
    setExpRoleAr('');
    setExpRoleEn('');
    setExpCompAr('');
    setExpCompEn('');
    setExpPeriodAr('');
    setExpPeriodEn('');
    setExpBulletAr('');
    setExpBulletEn('');
    notify(lang === 'ar' ? 'تمت إضافة الخبرة العملية!' : 'Experience added!');
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillEn.trim() && !skillAr.trim()) return;
    addSkill({
      name: { ar: skillAr || skillEn, en: skillEn || skillAr },
      category: skillCat,
      level: skillLevel,
      visible: true,
    });
    setSkillAr('');
    setSkillEn('');
    notify(lang === 'ar' ? 'تمت إضافة المهارة!' : 'Skill added!');
  };

  const maxViews = Math.max(...data.analytics.weeklyViews.map((d) => d.views), 1);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Toast Notification */}
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed top-20 inset-inline-end-6 z-[90] flex items-center gap-2 rounded-xl border-1.5 border-[var(--border-strong)] bg-[var(--accent)] px-4 py-2.5 text-xs font-bold text-[var(--accent-ink)] shadow-[var(--shadow-ink)]"
        >
          <CheckCircle2 size={15} />
          <span>{toast}</span>
        </motion.div>
      )}

      {/* Dashboard Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono-code text-xs font-bold tracking-widest text-[var(--accent)] uppercase">
            {lang === 'ar' ? 'لوحة إدارة البورتفوليو المباشرة' : 'LIVE PORTFOLIO CMS DASHBOARD'}
          </span>
          <h1 className="mt-1 text-2xl font-extrabold text-[var(--ink)] sm:text-3xl">
            {lang === 'ar' ? `أهلاً، ${data.profile.name.ar}` : `Welcome, ${data.profile.name.en}`}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportJSON}
            className="editorial-btn inline-flex items-center gap-1.5 rounded-xl bg-[var(--surface)] px-3.5 py-2 text-xs font-bold text-[var(--ink)]"
          >
            <Download size={14} className="text-[var(--accent)]" />
            <span>{lang === 'ar' ? 'تصدير JSON' : 'Export JSON'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              resetToDefaults();
              notify(lang === 'ar' ? 'تمت استعادة البيانات الافتراضية' : 'Reset to CV defaults');
            }}
            className="editorial-btn inline-flex items-center gap-1.5 rounded-xl bg-[var(--surface)] px-3.5 py-2 text-xs font-bold text-[var(--warm)]"
          >
            <RotateCcw size={14} />
            <span>{lang === 'ar' ? 'استعادة الافتراضي' : 'Reset Defaults'}</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('security')}
            className="editorial-btn inline-flex items-center gap-1.5 rounded-xl bg-[var(--surface)] px-3.5 py-2 text-xs font-bold text-[var(--ink)]"
          >
            <KeyRound size={14} className="text-[var(--accent)]" />
            <span>{lang === 'ar' ? 'تغيير كلمة المرور' : 'Change Password'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              lockDashboardSession();
              setActiveView('portfolio');
              window.scrollTo({ top: 0 });
            }}
            className="editorial-btn inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-3.5 py-2 text-xs font-bold text-[#151515]"
          >
            <Lock size={14} />
            <span>{lang === 'ar' ? 'قفل وخروج' : 'Lock & Exit'}</span>
          </button>
        </div>
      </div>

      {/* Main Layout: Sidebar + Content */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <div className="flex flex-row gap-1.5 overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 lg:flex-col">
            {tabs.map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`flex shrink-0 items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs font-bold transition-all ${
                    active
                      ? 'border border-[var(--border-strong)] bg-[var(--accent)] text-[var(--accent-ink)] shadow-[var(--shadow-ink-sm)]'
                      : 'text-[var(--ink-muted)] hover:bg-[var(--surface-alt)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {t.icon}
                    <span>{t.label[lang]}</span>
                  </span>
                  {t.badge !== undefined && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 font-mono-code text-[10px] font-extrabold ${
                        active
                          ? 'bg-[var(--accent-ink)]/20 text-[var(--accent-ink)]'
                          : 'bg-[var(--ground)] text-[var(--ink)]'
                      }`}
                    >
                      {t.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Tab Content */}
        <div className="lg:col-span-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
          {/* 1. OVERVIEW TAB */}
          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  {
                    label: lang === 'ar' ? 'زيارات البورتفوليو' : 'Profile Views',
                    val: data.analytics.profileViews.toLocaleString(),
                    accent: 'text-[var(--accent)]',
                  },
                  {
                    label: lang === 'ar' ? 'تحميلات السيرة الذاتية' : 'CV Downloads',
                    val: data.analytics.cvDownloads.toLocaleString(),
                    accent: 'text-[var(--warm)]',
                  },
                  {
                    label: lang === 'ar' ? 'تفاعلات الصورة' : 'Portrait Interactions',
                    val: data.analytics.portraitInteractions.toLocaleString(),
                    accent: 'text-[var(--accent)]',
                  },
                  {
                    label: lang === 'ar' ? 'رسائل غير مقروءة' : 'Unread Messages',
                    val: String(unreadCount),
                    accent: 'text-[var(--warm)]',
                  },
                ].map((kpi, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22, delay: i * 0.06 }}
                    className="editorial-card rounded-2xl p-4"
                  >
                    <div className={`font-mono-code text-2xl font-extrabold ${kpi.accent}`}>
                      {kpi.val}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-[var(--ink-muted)]">
                      {kpi.label}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Weekly Activity Chart */}
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-extrabold text-[var(--ink)]">
                      {lang === 'ar' ? 'الزيارات الأسبوعية للبورتفوليو' : 'Weekly Portfolio Traffic'}
                    </h2>
                    <p className="text-xs text-[var(--ink-muted)]">
                      {lang === 'ar'
                        ? 'معدل التفاعل خلال آخر 7 أيام'
                        : 'Visitor engagement over the last 7 days'}
                    </p>
                  </div>
                  <span className="rounded-lg bg-[var(--accent-soft)] px-2.5 py-1 font-mono-code text-xs font-bold text-[var(--accent)]">
                    +18.4%
                  </span>
                </div>

                <div className="flex h-48 items-end justify-between gap-2 pt-4">
                  {data.analytics.weeklyViews.map((item) => {
                    const pct = Math.round((item.views / maxViews) * 100);
                    return (
                      <div key={item.day} className="flex flex-1 flex-col items-center gap-2">
                        <span className="font-mono-code text-[11px] font-bold text-[var(--ink-muted)]">
                          {item.views}
                        </span>
                        <div className="flex h-36 w-full items-end justify-center">
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${pct}%` }}
                            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                            className="w-full max-w-[40px] rounded-t-lg border border-[var(--border-strong)] bg-[var(--accent)]"
                          />
                        </div>
                        <span className="font-mono-code text-[11px] font-semibold text-[var(--ink)]">
                          {item.day}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 2. PROFILE TAB */}
          {tab === 'profile' && (
            <div className="space-y-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-5">
                <div className="flex items-center gap-4">
                  <img
                    src={data.profile.avatarUrl}
                    alt={data.profile.name[lang]}
                    className="h-16 w-16 rounded-2xl border-2 border-[var(--border-strong)] object-cover object-top"
                  />
                  <div>
                    <h2 className="text-base font-extrabold text-[var(--ink)]">
                      {lang === 'ar' ? 'الصورة الشخصية التفاعلية' : 'Interactive Portrait Photo'}
                    </h2>
                    <p className="text-xs text-[var(--ink-muted)]">
                      {lang === 'ar'
                        ? 'أي صورة ترفعها هنا ستعمل مباشرة بتأثير السحب والمرونة!'
                        : 'Any photo uploaded here immediately works with WebGL elastic warp!'}
                    </p>
                  </div>
                </div>
                <label className="editorial-btn inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--accent-ink)]">
                  <Upload size={14} />
                  <span>{lang === 'ar' ? 'تغيير الصورة' : 'Change Photo'}</span>
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[var(--ink)]">
                    {lang === 'ar' ? 'الاسم (عربي)' : 'Name (Arabic)'}
                  </label>
                  <input
                    value={data.profile.name.ar}
                    onChange={(e) =>
                      updateProfile({ name: { ...data.profile.name, ar: e.target.value } })
                    }
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 text-sm text-[var(--ink)]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[var(--ink)]">
                    {lang === 'ar' ? 'الاسم (إنجليزي)' : 'Name (English)'}
                  </label>
                  <input
                    value={data.profile.name.en}
                    onChange={(e) =>
                      updateProfile({ name: { ...data.profile.name, en: e.target.value } })
                    }
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 text-sm text-[var(--ink)]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[var(--ink)]">
                    {lang === 'ar' ? 'المسمى الوظيفي (عربي)' : 'Role (Arabic)'}
                  </label>
                  <input
                    value={data.profile.role.ar}
                    onChange={(e) =>
                      updateProfile({ role: { ...data.profile.role, ar: e.target.value } })
                    }
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 text-sm text-[var(--ink)]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[var(--ink)]">
                    {lang === 'ar' ? 'المسمى الوظيفي (إنجليزي)' : 'Role (English)'}
                  </label>
                  <input
                    value={data.profile.role.en}
                    onChange={(e) =>
                      updateProfile({ role: { ...data.profile.role, en: e.target.value } })
                    }
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 text-sm text-[var(--ink)]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[var(--ink)]">Email</label>
                  <input
                    value={data.profile.email}
                    onChange={(e) => updateProfile({ email: e.target.value })}
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 font-mono-code text-sm text-[var(--ink)]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[var(--ink)]">Phone</label>
                  <input
                    value={data.profile.phone}
                    onChange={(e) => updateProfile({ phone: e.target.value })}
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 font-mono-code text-sm text-[var(--ink)]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[var(--ink)]">
                    {lang === 'ar' ? 'النبذة التعريفية (عربي)' : 'Summary (Arabic)'}
                  </label>
                  <textarea
                    rows={4}
                    value={data.profile.summary.ar}
                    onChange={(e) =>
                      updateProfile({ summary: { ...data.profile.summary, ar: e.target.value } })
                    }
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 text-sm text-[var(--ink)]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[var(--ink)]">
                    {lang === 'ar' ? 'النبذة التعريفية (إنجليزي)' : 'Summary (English)'}
                  </label>
                  <textarea
                    rows={4}
                    value={data.profile.summary.en}
                    onChange={(e) =>
                      updateProfile({ summary: { ...data.profile.summary, en: e.target.value } })
                    }
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 text-sm text-[var(--ink)]"
                  />
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--ground)] p-3.5">
                <input
                  type="checkbox"
                  checked={data.profile.availableForWork}
                  onChange={(e) => updateProfile({ availableForWork: e.target.checked })}
                  className="h-4 w-4 accent-[var(--accent)]"
                />
                <span className="text-xs font-bold text-[var(--ink)]">
                  {lang === 'ar'
                    ? 'إظهار شارة "متاح لفرص العمل" في الصفحة الرئيسية'
                    : 'Show "Available for Work" live status badge in Hero'}
                </span>
              </label>
            </div>
          )}

          {/* 3. PROJECTS TAB */}
          {tab === 'projects' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddProject}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <h2 className="mb-4 flex items-center gap-2 text-sm font-extrabold text-[var(--ink)]">
                  <Plus size={16} className="text-[var(--accent)]" />
                  <span>{lang === 'ar' ? 'إضافة مشروع جديد' : 'Add New Project'}</span>
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    value={projTitleAr}
                    onChange={(e) => setProjTitleAr(e.target.value)}
                    placeholder={lang === 'ar' ? 'اسم المشروع (عربي)' : 'Project Title (AR)'}
                    className="rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 text-sm text-[var(--ink)]"
                  />
                  <input
                    value={projTitleEn}
                    onChange={(e) => setProjTitleEn(e.target.value)}
                    placeholder={lang === 'ar' ? 'اسم المشروع (إنجليزي)' : 'Project Title (EN)'}
                    className="rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 text-sm text-[var(--ink)]"
                  />
                  <input
                    value={projSubAr}
                    onChange={(e) => setProjSubAr(e.target.value)}
                    placeholder={lang === 'ar' ? 'وصف مختصر (عربي)' : 'Subtitle (AR)'}
                    className="rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 text-sm text-[var(--ink)]"
                  />
                  <input
                    value={projSubEn}
                    onChange={(e) => setProjSubEn(e.target.value)}
                    placeholder={lang === 'ar' ? 'وصف مختصر (إنجليزي)' : 'Subtitle (EN)'}
                    className="rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 text-sm text-[var(--ink)]"
                  />
                  <select
                    value={projCat}
                    onChange={(e) => setProjCat(e.target.value as ProjectCategory)}
                    className="rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 text-sm text-[var(--ink)]"
                  >
                    <option value="mobile">Mobile App</option>
                    <option value="web">Web App</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="ai">AI Platform</option>
                    <option value="edtech">EdTech</option>
                  </select>
                  <input
                    value={projPeriod}
                    onChange={(e) => setProjPeriod(e.target.value)}
                    placeholder="2026"
                    className="rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 font-mono-code text-sm text-[var(--ink)]"
                  />
                  <input
                    value={projTools}
                    onChange={(e) => setProjTools(e.target.value)}
                    placeholder="Tools (comma separated)"
                    className="sm:col-span-2 rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 font-mono-code text-sm text-[var(--ink)]"
                  />
                  <textarea
                    rows={2}
                    value={projDescAr}
                    onChange={(e) => setProjDescAr(e.target.value)}
                    placeholder={lang === 'ar' ? 'التفاصيل (عربي)' : 'Description (AR)'}
                    className="rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 text-sm text-[var(--ink)]"
                  />
                  <textarea
                    rows={2}
                    value={projDescEn}
                    onChange={(e) => setProjDescEn(e.target.value)}
                    placeholder={lang === 'ar' ? 'التفاصيل (إنجليزي)' : 'Description (EN)'}
                    className="rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 text-sm text-[var(--ink)]"
                  />
                </div>
                <button
                  type="submit"
                  className="editorial-btn mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--accent-ink)]"
                >
                  <Plus size={14} />
                  <span>{lang === 'ar' ? 'إضافة المشروع' : 'Add Project'}</span>
                </button>
              </form>

              <div className="space-y-3">
                {data.projects.map((p) => (
                  <div
                    key={p.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
                  >
                    <div>
                      <div className="text-sm font-extrabold text-[var(--ink)]">{p.title[lang]}</div>
                      <div className="text-xs text-[var(--ink-muted)]">
                        {p.period} • {p.tools.join(', ')}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        deleteProject(p.id);
                        notify(lang === 'ar' ? 'تم حذف المشروع' : 'Project deleted');
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--warm)] hover:bg-[var(--warm-soft)]"
                      aria-label="Delete project"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. EXPERIENCE TAB */}
          {tab === 'experience' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddExperience}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <h2 className="mb-4 flex items-center gap-2 text-sm font-extrabold text-[var(--ink)]">
                  <Plus size={16} className="text-[var(--accent)]" />
                  <span>{lang === 'ar' ? 'إضافة خبرة عملية' : 'Add Work Experience'}</span>
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    value={expRoleAr}
                    onChange={(e) => setExpRoleAr(e.target.value)}
                    placeholder={lang === 'ar' ? 'المسمى الوظيفي (عربي)' : 'Role (AR)'}
                    className="rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 text-sm text-[var(--ink)]"
                  />
                  <input
                    value={expRoleEn}
                    onChange={(e) => setExpRoleEn(e.target.value)}
                    placeholder={lang === 'ar' ? 'المسمى الوظيفي (إنجليزي)' : 'Role (EN)'}
                    className="rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 text-sm text-[var(--ink)]"
                  />
                  <input
                    value={expCompAr}
                    onChange={(e) => setExpCompAr(e.target.value)}
                    placeholder={lang === 'ar' ? 'الشركة (عربي)' : 'Company (AR)'}
                    className="rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 text-sm text-[var(--ink)]"
                  />
                  <input
                    value={expCompEn}
                    onChange={(e) => setExpCompEn(e.target.value)}
                    placeholder={lang === 'ar' ? 'الشركة (إنجليزي)' : 'Company (EN)'}
                    className="rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 text-sm text-[var(--ink)]"
                  />
                  <input
                    value={expPeriodAr}
                    onChange={(e) => setExpPeriodAr(e.target.value)}
                    placeholder={lang === 'ar' ? 'الفترة (عربي)' : 'Period (AR)'}
                    className="rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 text-sm text-[var(--ink)]"
                  />
                  <input
                    value={expPeriodEn}
                    onChange={(e) => setExpPeriodEn(e.target.value)}
                    placeholder={lang === 'ar' ? 'الفترة (إنجليزي)' : 'Period (EN)'}
                    className="rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 text-sm text-[var(--ink)]"
                  />
                  <textarea
                    rows={2}
                    value={expBulletAr}
                    onChange={(e) => setExpBulletAr(e.target.value)}
                    placeholder={lang === 'ar' ? 'المهام (سطر لكل نقطة - عربي)' : 'Bullets (AR, one per line)'}
                    className="rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 text-sm text-[var(--ink)]"
                  />
                  <textarea
                    rows={2}
                    value={expBulletEn}
                    onChange={(e) => setExpBulletEn(e.target.value)}
                    placeholder={lang === 'ar' ? 'المهام (سطر لكل نقطة - إنجليزي)' : 'Bullets (EN, one per line)'}
                    className="rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3.5 py-2 text-sm text-[var(--ink)]"
                  />
                </div>
                <button
                  type="submit"
                  className="editorial-btn mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--accent-ink)]"
                >
                  <Plus size={14} />
                  <span>{lang === 'ar' ? 'إضافة الخبرة' : 'Add Experience'}</span>
                </button>
              </form>

              <div className="space-y-3">
                {data.experiences.map((exp) => (
                  <div
                    key={exp.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
                  >
                    <div>
                      <div className="text-sm font-extrabold text-[var(--ink)]">
                        {exp.role[lang]} — <span className="text-[var(--warm)]">{exp.company[lang]}</span>
                      </div>
                      <div className="text-xs text-[var(--ink-muted)]">
                        {exp.period[lang]} • {exp.location[lang]}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        deleteExperience(exp.id);
                        notify(lang === 'ar' ? 'تم حذف الخبرة' : 'Experience deleted');
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--warm)] hover:bg-[var(--warm-soft)]"
                      aria-label="Delete experience"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. SKILLS TAB */}
          {tab === 'skills' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddSkill}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <h2 className="mb-4 flex items-center gap-2 text-sm font-extrabold text-[var(--ink)]">
                  <Plus size={16} className="text-[var(--accent)]" />
                  <span>{lang === 'ar' ? 'إضافة مهارة جديدة' : 'Add New Skill'}</span>
                </h2>
                <div className="grid gap-3 sm:grid-cols-4">
                  <input
                    value={skillAr}
                    onChange={(e) => setSkillAr(e.target.value)}
                    placeholder={lang === 'ar' ? 'المهارة (عربي)' : 'Skill (AR)'}
                    className="rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3 py-2 text-sm text-[var(--ink)]"
                  />
                  <input
                    value={skillEn}
                    onChange={(e) => setSkillEn(e.target.value)}
                    placeholder={lang === 'ar' ? 'المهارة (إنجليزي)' : 'Skill (EN)'}
                    className="rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3 py-2 text-sm text-[var(--ink)]"
                  />
                  <select
                    value={skillCat}
                    onChange={(e) => setSkillCat(e.target.value as SkillCategory)}
                    className="rounded-xl border border-[var(--border)] bg-[var(--ground)] px-3 py-2 text-sm text-[var(--ink)]"
                  >
                    <option value="testing">Core Testing</option>
                    <option value="api_db">API & SQL</option>
                    <option value="tools">Tools</option>
                    <option value="methodology">Methodology</option>
                  </select>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min={40}
                      max={100}
                      value={skillLevel}
                      onChange={(e) => setSkillLevel(Number(e.target.value))}
                      className="w-full accent-[var(--accent)]"
                    />
                    <span className="font-mono-code text-xs font-bold text-[var(--ink)]">
                      {skillLevel}%
                    </span>
                  </div>
                </div>
                <button
                  type="submit"
                  className="editorial-btn mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--accent-ink)]"
                >
                  <Plus size={14} />
                  <span>{lang === 'ar' ? 'إضافة المهارة' : 'Add Skill'}</span>
                </button>
              </form>

              <div className="grid gap-3 sm:grid-cols-2">
                {data.skills.map((s) => (
                  <div
                    key={s.id}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[var(--ink)]">{s.name[lang]}</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateSkill(s.id, { visible: !s.visible })}
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                          title={s.visible ? 'Hide' : 'Show'}
                        >
                          {s.visible ? <Eye size={13} /> : <EyeOff size={13} />}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteSkill(s.id)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--warm)] hover:bg-[var(--warm-soft)]"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <input
                        type="range"
                        min={30}
                        max={100}
                        value={s.level}
                        onChange={(e) => updateSkill(s.id, { level: Number(e.target.value) })}
                        className="w-full accent-[var(--accent)]"
                      />
                      <span className="font-mono-code text-xs font-bold text-[var(--accent)]">
                        {s.level}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. INBOX TAB */}
          {tab === 'inbox' && (
            <div className="space-y-4">
              {data.messages.length === 0 ? (
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center text-sm text-[var(--ink-muted)]">
                  {lang === 'ar' ? 'لا توجد رسائل حالياً.' : 'No messages yet.'}
                </div>
              ) : (
                data.messages.map((m) => (
                  <div
                    key={m.id}
                    className={`rounded-2xl border p-5 transition-colors ${
                      m.read
                        ? 'border-[var(--border)] bg-[var(--surface)]'
                        : 'border-[var(--accent)] bg-[var(--accent-soft)]/40'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-extrabold text-[var(--ink)]">{m.name}</span>
                          {!m.read && (
                            <span className="rounded-full bg-[var(--warm)] px-2 py-0.5 text-[10px] font-bold text-white">
                              {lang === 'ar' ? 'جديد' : 'NEW'}
                            </span>
                          )}
                        </div>
                        <div className="font-mono-code text-xs text-[var(--ink-muted)]">
                          {m.email}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href={`mailto:${m.email}?subject=Re: ${encodeURIComponent(m.subject)}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-bold text-[var(--ink)] hover:border-[var(--accent)]"
                        >
                          <Mail size={12} />
                          <span>{lang === 'ar' ? 'رد' : 'Reply'}</span>
                        </a>
                        {!m.read && (
                          <button
                            type="button"
                            onClick={() => markMessageRead(m.id, true)}
                            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-bold text-[var(--accent)]"
                          >
                            <Check size={12} />
                            <span>{lang === 'ar' ? 'تمت القراءة' : 'Mark Read'}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => deleteMessage(m.id)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--warm)]"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                    <div className="mt-3 text-xs font-bold text-[var(--ink)]">{m.subject}</div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {m.message}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}

          {/* 7. PORTRAIT ANIMATION STUDIO TAB */}
          {tab === 'portrait' && (
            <div className="grid gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:grid-cols-12">
              <div className="space-y-4 md:col-span-7">
                <div>
                  <h2 className="text-base font-extrabold text-[var(--ink)]">
                    {lang === 'ar'
                      ? 'إعدادات أنميشن الصورة التفاعلية (WebGL Elastic)'
                      : 'Interactive Portrait Animation Studio'}
                  </h2>
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">
                    {lang === 'ar'
                      ? 'تحكم في قوة السحب المطاطي، والرفيق العائم أثناء التمرير، ووضع النوم التلقائي.'
                      : 'Fine-tune elastic drag physics, floating docked companion, and idle sleep mode.'}
                  </p>
                </div>

                <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--ground)] p-3.5">
                  <span className="text-xs font-bold text-[var(--ink)]">
                    {lang === 'ar' ? 'تفعيل السحب والمرونة (WebGL Warp)' : 'Enable WebGL Elastic Warp'}
                  </span>
                  <input
                    type="checkbox"
                    checked={data.portraitSettings.warpEnabled}
                    onChange={(e) => updatePortraitSettings({ warpEnabled: e.target.checked })}
                    className="h-4 w-4 accent-[var(--accent)]"
                  />
                </label>

                <div className="rounded-xl border border-[var(--border)] bg-[var(--ground)] p-3.5">
                  <div className="mb-2 flex items-center justify-between text-xs font-bold text-[var(--ink)]">
                    <span>{lang === 'ar' ? 'قوة التمدد والمرونة' : 'Elastic Warp Strength'}</span>
                    <span className="font-mono-code text-[var(--accent)]">
                      {data.portraitSettings.warpIntensity.toFixed(1)}x
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={1.5}
                    step={0.1}
                    value={data.portraitSettings.warpIntensity}
                    onChange={(e) =>
                      updatePortraitSettings({ warpIntensity: Number(e.target.value) })
                    }
                    className="w-full accent-[var(--accent)]"
                  />
                </div>

                <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--ground)] p-3.5">
                  <span className="text-xs font-bold text-[var(--ink)]">
                    {lang === 'ar'
                      ? 'تصغير الصورة كرفيق عائم عند التمرير'
                      : 'Dock Mini-Portrait Companion on Scroll'}
                  </span>
                  <input
                    type="checkbox"
                    checked={data.portraitSettings.dockOnScroll}
                    onChange={(e) => updatePortraitSettings({ dockOnScroll: e.target.checked })}
                    className="h-4 w-4 accent-[var(--accent)]"
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--ground)] p-3.5">
                  <span className="text-xs font-bold text-[var(--ink)]">
                    {lang === 'ar'
                      ? 'وضع النوم التلقائي (Zzz) عند الخمول'
                      : 'Idle Sleeping Animation (Zzz)'}
                  </span>
                  <input
                    type="checkbox"
                    checked={data.portraitSettings.idleSleepEnabled}
                    onChange={(e) =>
                      updatePortraitSettings({ idleSleepEnabled: e.target.checked })
                    }
                    className="h-4 w-4 accent-[var(--accent)]"
                  />
                </label>
              </div>

              <div className="flex flex-col items-center justify-center md:col-span-5">
                <div className="w-full max-w-[260px]">
                  <InteractivePortrait />
                </div>
                <span className="mt-4 text-center text-xs font-semibold text-[var(--ink-muted)]">
                  {lang === 'ar'
                    ? 'جرّب السحب والضغط هنا مباشرة لمعاينة الإعدادات'
                    : 'Test drag & click physics live right here'}
                </span>
              </div>
            </div>
          )}

          {/* 8. SECURITY & PASSWORD TAB */}
          {tab === 'security' && (
            <div className="space-y-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="flex items-start gap-3 border-b border-[var(--border)] pb-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)]">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-[var(--ink)]">
                    {lang === 'ar'
                      ? 'حماية لوحة التحكم وتغيير كلمة المرور'
                      : 'Dashboard Security & Change Password'}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {lang === 'ar'
                      ? 'تشفير PBKDF2 بـ 100,000 دورة مع ملح عشوائي (Salt)، وقفل تلقائي بعد 5 محاولات خاطئة أو عند الخمول لمدة 15 دقيقة.'
                      : 'Protected with salted PBKDF2 (100,000 iterations), 5-attempt brute-force lockout, and 15-minute inactivity auto-lock.'}
                  </p>
                </div>
              </div>

              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setPwStatus(null);
                  if (newPw !== confirmPw) {
                    setPwStatus({
                      type: 'err',
                      msg:
                        lang === 'ar'
                          ? 'كلمة المرور الجديدة غير متطابقة مع التأكيد.'
                          : 'New passwords do not match.',
                    });
                    return;
                  }
                  setPwSaving(true);
                  try {
                    const res = await changeDashboardPassword(curPw, newPw);
                    if (res.ok) {
                      setCurPw('');
                      setNewPw('');
                      setConfirmPw('');
                      setPwStatus({
                        type: 'ok',
                        msg:
                          lang === 'ar'
                            ? 'تم تغيير كلمة المرور وحفظها بتشفير عالٍ!'
                            : 'Password updated and re-hashed securely!',
                      });
                      notify(lang === 'ar' ? 'تم تحديث كلمة المرور' : 'Password changed');
                    } else if (res.error === 'wrong_current') {
                      setPwStatus({
                        type: 'err',
                        msg:
                          lang === 'ar'
                            ? 'كلمة المرور الحالية غير صحيحة.'
                            : 'Current password is incorrect.',
                      });
                    } else {
                      setPwStatus({
                        type: 'err',
                        msg:
                          lang === 'ar'
                            ? 'اختر كلمة مرور أقوى (8 أحرف على الأقل مع حروف كبيرة وصغيرة وأرقام/رموز).'
                            : 'Choose a stronger password (8+ chars with upper, lower, and number/symbol).',
                      });
                    }
                  } finally {
                    setPwSaving(false);
                  }
                }}
                className="max-w-lg space-y-4"
              >
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[var(--ink)]">
                    {lang === 'ar' ? 'كلمة المرور الحالية' : 'Current Password'}
                  </label>
                  <input
                    type="password"
                    required
                    value={curPw}
                    onChange={(e) => setCurPw(e.target.value)}
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--ground)] px-4 py-2.5 font-mono-code text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[var(--ink)]">
                    {lang === 'ar' ? 'كلمة المرور الجديدة' : 'New Password'}
                  </label>
                  <input
                    type="password"
                    required
                    value={newPw}
                    onChange={(e) => setNewPw(e.target.value)}
                    placeholder={
                      lang === 'ar' ? '8 أحرف على الأقل + أرقام ورموز' : 'Min 8 chars, mixed case & symbol'
                    }
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--ground)] px-4 py-2.5 font-mono-code text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                  />
                  {/* Strength meter */}
                  <div className="mt-2 flex gap-1.5">
                    {[1, 2, 3, 4].map((seg) => (
                      <div
                        key={seg}
                        className={`h-1.5 flex-1 rounded-full transition-colors ${
                          pwStrength.score >= seg
                            ? pwStrength.score >= 3
                              ? 'bg-[var(--accent)]'
                              : 'bg-amber-500'
                            : 'bg-[var(--border)]'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[var(--ink)]">
                    {lang === 'ar' ? 'تأكيد كلمة المرور الجديدة' : 'Confirm New Password'}
                  </label>
                  <input
                    type="password"
                    required
                    value={confirmPw}
                    onChange={(e) => setConfirmPw(e.target.value)}
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--ground)] px-4 py-2.5 font-mono-code text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                  />
                </div>

                {pwStatus && (
                  <div
                    className={`rounded-xl border px-3.5 py-2.5 text-xs font-bold ${
                      pwStatus.type === 'ok'
                        ? 'border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'border-red-500/40 bg-red-500/10 text-red-400'
                    }`}
                  >
                    {pwStatus.msg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={pwSaving}
                  className="editorial-btn inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-xs font-bold text-[#151515] disabled:opacity-50"
                >
                  <KeyRound size={14} />
                  <span>
                    {pwSaving
                      ? lang === 'ar'
                        ? 'جاري الحفظ...'
                        : 'Updating...'
                      : lang === 'ar'
                      ? 'حفظ كلمة المرور الجديدة'
                      : 'Update Password'}
                  </span>
                </button>
              </form>
            </div>
          )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
