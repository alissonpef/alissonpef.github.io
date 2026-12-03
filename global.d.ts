interface Github {
  username: string;
}
interface GitHubProjects {
  display?: boolean;
  header?: string;
  mode?: string;
  automatic?: {
    sortBy?: string;
    limit?: number;
    exclude?: {
      forks?: boolean;
      projects?: Array<string>;
    };
  };
  manual?: {
    projects?: Array<string>;
  };
}
interface ExternalProjects {
  header?: string;
  projects?: {
    title: string;
    description?: string;
    imageUrl?: string;
    link: string;
  }[];
}
interface Projects {
  github?: GitHubProjects;
  external?: ExternalProjects;
}
interface SEO {
  title?: string;
  description?: string;
  imageURL?: string;
}
interface Social {
  linkedin?: string;
  x?: string;
  mastodon?: string;
  researchGate?: string;
  facebook?: string;
  instagram?: string;
  reddit?: string;
  threads?: string;
  youtube?: string;
  udemy?: string;
  dribbble?: string;
  behance?: string;
  medium?: string;
  dev?: string;
  stackoverflow?: string;
  website?: string;
  telegram?: string;
  phone?: string;
  email?: string;
  discord?: string;
}
interface Resume {
  fileUrl?: string;
  fileName?: string;
}
interface About {
  title?: string;
  summary?: string;
}

interface ProfileOverrides {
  name?: string;
  bio?: string;
  location?: string;
  company?: string;
}

interface SkillGroup {
  category: string;
  items: string[];
}

interface Experience {
  company?: string;
  position?: string;
  description?: string[];
  from: string;
  to: string;
  companyLink?: string;
}
interface Certification {
  body?: string;
  name?: string;
  year?: string;
  link?: string;
}
interface Education {
  institution?: string;
  degree?: string;
  from: string;
  to: string;
}
interface Publication {
  title: string;
  conferenceName?: string;
  journalName?: string;
  authors?: string;
  link?: string;
  description?: string;
}
interface GoogleAnalytics {
  id?: string;
}
interface Hotjar {
  id?: string;
  snippetVersion?: number;
}
interface Blog {
  source?: string;
  username?: string;
  limit?: number;
}
interface ThemeConfig {
  defaultTheme?: string;
  disableSwitch?: boolean;
  respectPrefersColorScheme?: boolean;
  displayAvatarRing?: boolean;
  themes?: Array<string>;
}
interface Config {
  github: Github;
  base?: string;
  projects?: Projects;
  seo?: SEO;
  social?: Social;
  about?: About;
  profile?: ProfileOverrides;
  skills?: Array<SkillGroup>;
  experiences?: Array<Experience>;
  certifications?: Array<Certification>;
  educations?: Array<Education>;
  publications?: Array<Publication>;
  resume?: Resume;
  googleAnalytics?: GoogleAnalytics;
  hotjar?: Hotjar;
  blog?: Blog;
  themeConfig?: ThemeConfig;
  footer?: string;
  enablePWA?: boolean;
}
declare const CONFIG: Config;
declare const CONFIG_PTBR: Config;
