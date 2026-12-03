import { IconType } from 'react-icons';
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
  icon?: IconType;
  color: string;
  textColor?: string;
};

// Brand colors and logos, same palette used in the GitHub profile README.
// Skills without an official logo (U-Net, RAG, ChromaDB...) get a colored
// or neutral badge without an icon.
const BRANDS: Record<string, SkillBrand> = {
  python: { icon: SiPython, color: '#3776AB' },
  typescript: { icon: SiTypescript, color: '#3178C6' },
  javascript: { icon: SiJavascript, color: '#F7DF1E', textColor: '#000000' },
  sql: { color: '#336791' },
  pytorch: { icon: SiPytorch, color: '#EE4C2C' },
  yolo: { icon: SiUltralytics, color: '#111F68' },
  opencv: { icon: SiOpencv, color: '#5C3EE8' },
  langchain: { icon: SiLangchain, color: '#1C3C3C' },
  fastapi: { icon: SiFastapi, color: '#009688' },
  pydantic: { icon: SiPydantic, color: '#E92063' },
  'node.js': { icon: SiNodedotjs, color: '#339933' },
  'express.js': { icon: SiExpress, color: '#000000' },
  pytest: { icon: SiPytest, color: '#0A9EDC' },
  postgresql: { icon: SiPostgresql, color: '#4169E1' },
  chromadb: { color: '#FF6B35' },
  docker: { icon: SiDocker, color: '#2496ED' },
  git: { icon: SiGit, color: '#F05032' },
  github: { icon: SiGithub, color: '#181717' },
  'github actions': { icon: SiGithubactions, color: '#2088FF' },
  linux: { icon: SiLinux, color: '#FCC624', textColor: '#000000' },
};

export const getSkillBrand = (name: string): SkillBrand | undefined =>
  BRANDS[name.split(' (')[0].trim().toLowerCase()];
