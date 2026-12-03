import { IconType } from 'react-icons';
import {
  LuBot,
  LuBrain,
  LuDatabase,
  LuFileSearch,
  LuNetwork,
} from 'react-icons/lu';
import {
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiJavascript,
  SiLangchain,
  SiLinux,
  SiMlflow,
  SiNodedotjs,
  SiOpencv,
  SiPostgresql,
  SiPydantic,
  SiPytest,
  SiPython,
  SiPytorch,
  SiTypescript,
  SiUltralytics,
} from 'react-icons/si';

export type SkillBrand = {
  icon: IconType;
  // Brand color for the logo. Omit it to use the theme text color (logos that
  // are black or very dark would disappear on a dark background).
  color?: string;
};

// Every skill gets an icon so the chips look uniform: official logos in their
// brand color where one exists, a generic icon in the theme accent otherwise.
const BRANDS: Record<string, SkillBrand> = {
  python: { icon: SiPython, color: '#3776AB' },
  typescript: { icon: SiTypescript, color: '#3178C6' },
  javascript: { icon: SiJavascript, color: '#F7DF1E' },
  sql: { icon: LuDatabase },
  pytorch: { icon: SiPytorch, color: '#EE4C2C' },
  yolo: { icon: SiUltralytics },
  'u-net': { icon: LuNetwork },
  opencv: { icon: SiOpencv, color: '#5C3EE8' },
  llms: { icon: LuBrain },
  rag: { icon: LuFileSearch },
  agents: { icon: LuBot },
  agentes: { icon: LuBot },
  langchain: { icon: SiLangchain, color: '#1C9C8C' },
  fastapi: { icon: SiFastapi, color: '#009688' },
  pydantic: { icon: SiPydantic, color: '#E92063' },
  'node.js': { icon: SiNodedotjs, color: '#339933' },
  'express.js': { icon: SiExpress },
  pytest: { icon: SiPytest, color: '#0A9EDC' },
  postgresql: { icon: SiPostgresql, color: '#4169E1' },
  chromadb: { icon: LuDatabase, color: '#FF6B35' },
  docker: { icon: SiDocker, color: '#2496ED' },
  mlflow: { icon: SiMlflow, color: '#0194E2' },
  git: { icon: SiGit, color: '#F05032' },
  github: { icon: SiGithub },
  'github actions': { icon: SiGithubactions, color: '#2088FF' },
  linux: { icon: SiLinux, color: '#FCC624' },
};

export const getSkillBrand = (name: string): SkillBrand | undefined =>
  BRANDS[name.split(' (')[0].trim().toLowerCase()];
