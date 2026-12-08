import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type {
  ActiveView,
  ContactMessage,
  ExperienceItem,
  Lang,
  PortfolioData,
  PortraitSettings,
  ProfileData,
  ProjectItem,
  SkillItem,
  Theme,
} from '../types/portfolio';
import { INITIAL_PORTFOLIO_DATA } from '../data/initialData';

const STORAGE_KEY = 'elsaeed_portfolio_data_v3';
const THEME_KEY = 'elsaeed_portfolio_theme_v1';
const LANG_KEY = 'elsaeed_portfolio_lang_v1';

interface PortfolioContextValue {
  data: PortfolioData;
  lang: Lang;
  theme: Theme;
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  toggleLang: () => void;
  setLang: (lang: Lang) => void;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  updateProfile: (partial: Partial<ProfileData>) => void;
  addProject: (project: Omit<ProjectItem, 'id'>) => void;
  updateProject: (id: string, project: Partial<ProjectItem>) => void;
  deleteProject: (id: string) => void;
  addExperience: (exp: Omit<ExperienceItem, 'id'>) => void;
  updateExperience: (id: string, exp: Partial<ExperienceItem>) => void;
  deleteExperience: (id: string) => void;
  addSkill: (skill: Omit<SkillItem, 'id'>) => void;
  updateSkill: (id: string, skill: Partial<SkillItem>) => void;
  deleteSkill: (id: string) => void;
  addMessage: (msg: Omit<ContactMessage, 'id' | 'createdAt' | 'read'>) => void;
  markMessageRead: (id: string, read?: boolean) => void;
  deleteMessage: (id: string) => void;
  updatePortraitSettings: (partial: Partial<PortraitSettings>) => void;
  trackPortraitInteraction: () => void;
  trackCvDownload: () => void;
  resetToDefaults: () => void;
  unreadCount: number;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<PortfolioData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as PortfolioData;
        return {
          ...INITIAL_PORTFOLIO_DATA,
          ...parsed,
          profile: { ...INITIAL_PORTFOLIO_DATA.profile, ...parsed.profile },
          portraitSettings: {
            ...INITIAL_PORTFOLIO_DATA.portraitSettings,
            ...parsed.portraitSettings,
          },
          analytics: {
            ...INITIAL_PORTFOLIO_DATA.analytics,
            ...parsed.analytics,
          },
        };
      }
    } catch {
      // Fallback to initial
    }
    return INITIAL_PORTFOLIO_DATA;
  });

  const [theme, setThemeState] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore
    }
    return 'dark';
  });

  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'ar' || saved === 'en') return saved;
    } catch {
      // Ignore
    }
    return 'en';
  });

  const [activeView, setActiveView] = useState<ActiveView>('portfolio');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota errors
    }
  }, [data]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? `${data.profile.name.ar} | ${data.profile.role.ar}`
        : `${data.profile.name.en} | ${data.profile.role.en}`;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Ignore
    }
  }, [lang, data.profile.name, data.profile.role]);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const setTheme = useCallback((t: Theme) => setThemeState(t), []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'ar' ? 'en' : 'ar'));
  }, []);

  const setLang = useCallback((l: Lang) => setLangState(l), []);

  const updateProfile = useCallback((partial: Partial<ProfileData>) => {
    setData((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...partial },
    }));
  }, []);

  const addProject = useCallback((project: Omit<ProjectItem, 'id'>) => {
    const newItem: ProjectItem = { ...project, id: `proj-${Date.now()}` };
    setData((prev) => ({
      ...prev,
      projects: [newItem, ...prev.projects],
    }));
  }, []);

  const updateProject = useCallback((id: string, project: Partial<ProjectItem>) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...project } : p)),
    }));
  }, []);

  const deleteProject = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  }, []);

  const addExperience = useCallback((exp: Omit<ExperienceItem, 'id'>) => {
    const newItem: ExperienceItem = { ...exp, id: `exp-${Date.now()}` };
    setData((prev) => ({
      ...prev,
      experiences: [newItem, ...prev.experiences],
    }));
  }, []);

  const updateExperience = useCallback((id: string, exp: Partial<ExperienceItem>) => {
    setData((prev) => ({
      ...prev,
      experiences: prev.experiences.map((e) => (e.id === id ? { ...e, ...exp } : e)),
    }));
  }, []);

  const deleteExperience = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((e) => e.id !== id),
    }));
  }, []);

  const addSkill = useCallback((skill: Omit<SkillItem, 'id'>) => {
    const newItem: SkillItem = { ...skill, id: `sk-${Date.now()}` };
    setData((prev) => ({
      ...prev,
      skills: [...prev.skills, newItem],
    }));
  }, []);

  const updateSkill = useCallback((id: string, skill: Partial<SkillItem>) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.map((s) => (s.id === id ? { ...s, ...skill } : s)),
    }));
  }, []);

  const deleteSkill = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
    }));
  }, []);

  const addMessage = useCallback(
    (msg: Omit<ContactMessage, 'id' | 'createdAt' | 'read'>) => {
      const newMsg: ContactMessage = {
        ...msg,
        id: `msg-${Date.now()}`,
        createdAt: new Date().toISOString(),
        read: false,
      };
      setData((prev) => ({
        ...prev,
        messages: [newMsg, ...prev.messages],
      }));
    },
    []
  );

  const markMessageRead = useCallback((id: string, read = true) => {
    setData((prev) => ({
      ...prev,
      messages: prev.messages.map((m) => (m.id === id ? { ...m, read } : m)),
    }));
  }, []);

  const deleteMessage = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      messages: prev.messages.filter((m) => m.id !== id),
    }));
  }, []);

  const updatePortraitSettings = useCallback((partial: Partial<PortraitSettings>) => {
    setData((prev) => ({
      ...prev,
      portraitSettings: { ...prev.portraitSettings, ...partial },
    }));
  }, []);

  const trackPortraitInteraction = useCallback(() => {
    setData((prev) => ({
      ...prev,
      analytics: {
        ...prev.analytics,
        portraitInteractions: prev.analytics.portraitInteractions + 1,
      },
    }));
  }, []);

  const trackCvDownload = useCallback(() => {
    setData((prev) => ({
      ...prev,
      analytics: {
        ...prev.analytics,
        cvDownloads: prev.analytics.cvDownloads + 1,
      },
    }));
  }, []);

  const resetToDefaults = useCallback(() => {
    setData(INITIAL_PORTFOLIO_DATA);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const unreadCount = data.messages.filter((m) => !m.read).length;

  return (
    <PortfolioContext.Provider
      value={{
        data,
        lang,
        theme,
        activeView,
        setActiveView,
        toggleLang,
        setLang,
        toggleTheme,
        setTheme,
        updateProfile,
        addProject,
        updateProject,
        deleteProject,
        addExperience,
        updateExperience,
        deleteExperience,
        addSkill,
        updateSkill,
        deleteSkill,
        addMessage,
        markMessageRead,
        deleteMessage,
        updatePortraitSettings,
        trackPortraitInteraction,
        trackCvDownload,
        resetToDefaults,
        unreadCount,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider');
  return ctx;
}
