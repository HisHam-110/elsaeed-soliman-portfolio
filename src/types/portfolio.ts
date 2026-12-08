export type Lang = 'ar' | 'en';
export type Theme = 'light' | 'dark';
export type ActiveView = 'portfolio' | 'dashboard';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface ProfileData {
  name: BilingualText;
  role: BilingualText;
  tagline: BilingualText;
  summary: BilingualText;
  location: BilingualText;
  email: string;
  phone: string;
  linkedin: string;
  avatarUrl: string;
  cvUrl: string;
  availableForWork: boolean;
  availabilityLabel: BilingualText;
  stats: {
    yearsExp: string;
    projectsTested: string;
    testCases: string;
    bugResolutionRate: string;
  };
}

export interface ExperienceItem {
  id: string;
  role: BilingualText;
  company: BilingualText;
  period: BilingualText;
  location: BilingualText;
  type: BilingualText;
  bullets: {
    ar: string[];
    en: string[];
  };
}

export type ProjectCategory = 'mobile' | 'web' | 'healthcare' | 'ai' | 'edtech';

export interface ProjectItem {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  category: ProjectCategory;
  period: string;
  description: BilingualText;
  highlights: {
    ar: string[];
    en: string[];
  };
  tools: string[];
  metrics: BilingualText;
  featured: boolean;
  url?: string;
  imageUrl?: string;
}

export type SkillCategory = 'testing' | 'api_db' | 'tools' | 'methodology';

export interface SkillItem {
  id: string;
  name: BilingualText;
  category: SkillCategory;
  level: number; // 0-100
  visible: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface PortraitSettings {
  warpEnabled: boolean;
  warpIntensity: number; // 0.5 to 1.5
  dockOnScroll: boolean;
  idleSleepEnabled: boolean;
}

export interface PortfolioData {
  profile: ProfileData;
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillItem[];
  messages: ContactMessage[];
  portraitSettings: PortraitSettings;
  analytics: {
    profileViews: number;
    cvDownloads: number;
    portraitInteractions: number;
    weeklyViews: { day: string; views: number }[];
  };
}
