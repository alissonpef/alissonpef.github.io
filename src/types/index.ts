export type Locale = 'en' | 'pt';

export interface LocalizedText {
  en: string;
  pt: string;
}

export interface ProjectMetric {
  value: string;
  label: LocalizedText;
}

export interface ProjectSection {
  title: LocalizedText;
  body: LocalizedText[];
  bullets?: LocalizedText[];
}

export interface ProjectItem {
  slug: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  category: LocalizedText;
  year: string;
  organization: string;
  role: LocalizedText;
  summary: LocalizedText;
  coverImage: string;
  coverFit?: 'cover' | 'contain';
  featuredOnHome?: boolean;
  repoUrl?: string;
  liveUrl?: string;
  paperUrl?: string;
  stack: string[];
  metrics?: ProjectMetric[];
  sections: ProjectSection[];
}

export interface ExperienceItem {
  company: string;
  position: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
  companyUrl?: string;
  highlights: LocalizedText[];
}

export interface ResearchItem {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  year: string;
  description: LocalizedText;
  coverImage: string;
  coverFit?: 'cover' | 'contain';
  link?: string;
}

export interface GitHubRepo {
  name: string;
  full_name: string;
  html_url: string;
  description: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  topics: string[];
  fork: boolean;
  archived: boolean;
  pushed_at: string;
}

export interface GitHubSnapshot {
  generatedAt: string;
  profile: {
    avatar_url: string;
    name: string;
    bio: string;
    location: string;
    company: string;
    public_repos: number;
  };
  repos: GitHubRepo[];
}
