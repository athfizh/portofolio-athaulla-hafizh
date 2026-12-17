export type Lang = 'en' | 'id';
export type Theme = 'light' | 'dark';

export interface BilingualText {
  en: string;
  id: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ProfileLocale {
  role: string;
  availability: string;
  tagline: string;
}

export interface ResumeVariant {
  id: 'pm' | 'frontend' | 'fullstack';
  title: BilingualText;
  subtitle: BilingualText;
  url: string;
  languagesLabel: BilingualText;
}

export interface Profile {
  name: string;
  email: string;
  resumes: ResumeVariant[];
  photo: string;
  social: {
    linkedin: string;
    github: string;
    instagram?: string;
  };
  en: ProfileLocale;
  id: ProfileLocale;
}

export type CaseCategory = 'coordination' | 'engineering';
export type ProjectCategory = 'web' | 'mobile' | 'desktop';

export interface UiLocale {
  nav: NavItem[];
  filters: {
    caseLabel: string;
    projectLabel: string;
    all: string;
    coordination: string;
    engineering: string;
    web: string;
    mobile: string;
    desktop: string;
    empty: string;
  };
  sections: {
    experienceLabel: string;
    experienceTitle: string;
    caseLabel: string;
    caseTitle: string;
    awardsLabel: string;
    awardsTitle: string;
    projectsLabel: string;
    inProgressWork: string;
    projectsTitle: string;
    skillsLabel: string;
    skillsTitle: string;
    certifications: string;
    inProgress: string;
    nextUp: string;
    education: string;
    gpa: string;
    currently: string;
    languages: string;
    artifacts: string;
    context: string;
    scope: string;
    approach: string;
    risks: string;
    results: string;
    contactHeading: string;
    contactTagline: string;
  };
  actions: {
    cv: string;
    copyEmail: string;
    preview: string;
    verify: string;
    viewLive: string;
    viewCode: string;
    expandCase: string;
    collapseCase: string;
    expandAll: string;
    collapseAll: string;
    cmdPlaceholder: string;
    noCmdResults: string;
    cvModalTitle: string;
    cvModalSubtitle: string;
  };
}

export interface Education {
  degree: string;
  institution: string;
  gpa: string;
  period: string;
}

export interface AboutLocale {
  bio: string[];
  philosophyTranslation: string;
  currentFocus: string[];
  education: Education;
}

export interface About {
  philosophy: string;
  en: AboutLocale;
  id: AboutLocale;
}

export interface ImpactStat {
  value: string;
  label: string;
}

export interface PanelRow {
  key: string;
  val: string;
}

export interface PanelLocale {
  title: string;
  status: string;
  rows: PanelRow[];
  foot?: string;
}

export interface GalleryImage {
  src: string;
  caption: BilingualText;
}

export interface ExperienceLocale {
  role: string;
  organization: string;
  description: string;
  highlights?: string[];
}

export interface ExperienceItem {
  id: string;
  category: BilingualText;
  period: BilingualText;
  en: ExperienceLocale;
  idLang: ExperienceLocale;
  images?: GalleryImage[];
}

export interface DiagramNode {
  title: BilingualText;
  detail: BilingualText;
  highlight?: boolean;
}

export interface CaseStudyDiagram {
  label: BilingualText;
  nodes: DiagramNode[];
}

export interface CaseStudyLocale {
  title: string;
  summary: string;
  outcomeHighlight: string;
  context: string;
  scope: string;
  approach: string[];
  risks: string[];
  artifacts: string[];
  results: string[];
}

export interface CaseStudyItem {
  id: string;
  slug: string;
  category: CaseCategory;
  period: BilingualText;
  role: BilingualText;
  focus: string[];
  link?: string;
  diagram?: CaseStudyDiagram;
  en: CaseStudyLocale;
  idLang: CaseStudyLocale;
}

export interface ProjectLocale {
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  status: BilingualText;
  github?: string;
  live?: string;
  tech: string[];
  en: ProjectLocale;
  idLang: ProjectLocale;
  images?: GalleryImage[];
}

export interface InProgressItem {
  title: string;
  status: BilingualText;
  tech: string[];
  en: { description: string };
  idLang: { description: string };
}

export interface CapabilityGroup {
  key: string;
  area: BilingualText;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  status: 'done' | 'planned';
  credentialId?: string;
  verify?: string;
}

export interface AwardLocale {
  title: string;
  description: string;
}

export interface AwardItem {
  event: string;
  issuer: string;
  date: BilingualText;
  en: AwardLocale;
  idLang: AwardLocale;
  images?: GalleryImage[];
}

export interface LanguageItem {
  name: BilingualText;
  level: BilingualText;
}

export interface PortfolioData {
  profile: Profile;
  ui: Record<Lang, UiLocale>;
  about: About;
  impact: Record<Lang, ImpactStat[]>;
  panel: Record<Lang, PanelLocale>;
  experiences: ExperienceItem[];
  caseStudies: CaseStudyItem[];
  projects: ProjectItem[];
  inProgress: InProgressItem[];
  capabilities: CapabilityGroup[];
  certifications: CertificationItem[];
  awards: AwardItem[];
  languages: LanguageItem[];
}
