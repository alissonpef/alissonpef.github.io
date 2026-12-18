import type { ExperienceItem, LocalizedText } from '../types';

export const PROFILE = {
  githubUsername: 'alissonpef',
  name: 'Álisson Pereira Ferreira',
  shortName: 'Álisson Pereira',
  role: {
    en: 'AI & Computer Vision Engineer',
    pt: 'Engenheiro de IA e Visão Computacional',
  } as LocalizedText,
  location: {
    en: 'Araranguá, SC, Brazil',
    pt: 'Araranguá, SC, Brasil',
  } as LocalizedText,
  company: 'Global Drones',
  companyUrl: 'https://globaldrones.com.br/',
  email: 'alissonpef@gmail.com',
  phone: '+55 (48) 99920-3057',
  social: {
    github: 'https://github.com/alissonpef',
    linkedin: 'https://www.linkedin.com/in/alisson-pereira-ferreira/',
    instagram: 'https://www.instagram.com/alissonpef/',
    email: 'mailto:alissonpef@gmail.com',
  },
  resume: {
    en: {
      url: '/resume.pdf',
      fileName: 'Resume - Alisson Ferreira (EN).pdf',
      label: 'Download resume (EN)',
    },
    pt: {
      url: '/curriculo.pdf',
      fileName: 'Currículo - Alisson Ferreira (PT-BR).pdf',
      label: 'Baixar currículo (PT)',
    },
  },
  paper: {
    title:
      'Optimizing UAV Spot Spraying via Adaptive Rectangular Decomposition',
    conference: 'SIBGRAPI 2026 (Conference on Graphics, Patterns and Images)',
    doi: 'https://doi.org/10.1109/sibgrapi72550.2026.11799183',
  },
  certificateUrl:
    'https://drive.google.com/file/d/1DXtN-G6XoN93iLX3bdeRkKgREhiDM80P/view?usp=sharing',
  excludedRepos: [
    'alissonpef/alissonpef.github.io',
    'alissonpef/alissonpef',
    'alissonpef/Curso.dev',
    'alissonpef/Backend_OneBitCode',
    'alissonpef/JavaScript_Rocketseat',
    'alissonpef/Python_OneBitCode',
    'alissonpef/Fullstack_Rocketseat',
  ],
};

export const NAV_ITEMS: Array<{ to: string; label: LocalizedText }> = [
  { to: '/about', label: { en: 'about', pt: 'sobre' } },
  { to: '/research', label: { en: 'research', pt: 'pesquisa' } },
  { to: '/portfolio', label: { en: 'portfolio', pt: 'portfólio' } },
  { to: '/contact', label: { en: 'contact', pt: 'contato' } },
];

export const HERO_COPY = {
  left: {
    title: { en: 'vision', pt: 'vision' },
    description: {
      en: 'Computer Vision, Deep Learning and LLM engineer working with aerial imagery, spatial analysis and model evaluation.',
      pt: 'Engenheiro de Visão Computacional, Deep Learning e LLMs atuando com imagens aéreas, análise espacial e avaliação de modelos.',
    },
  },
  right: {
    title: { en: 'coder', pt: 'coder' },
    description: {
      en: 'Building Python APIs, FastAPI services, MLOps pipelines and Docker containers to run AI models in production.',
      pt: 'Desenvolvendo APIs em Python, serviços FastAPI, pipelines de MLOps e containers Docker para rodar IA em produção.',
    },
  },
  latestWorkHeading: {
    en: 'Some of my latest work',
    pt: 'Alguns dos meus trabalhos recentes',
  },
};

export const ABOUT_COPY = {
  heading: { en: 'about', pt: 'sobre' },
  lead: {
    en: "I'm an AI & Computer Vision Engineer from Araranguá, Santa Catarina, Brazil.",
    pt: 'Sou Engenheiro de IA e Visão Computacional, de Araranguá, Santa Catarina.',
  },
  bio: {
    en: 'Computer Engineer graduated from UFSC, specializing in Computer Vision, Deep Learning, and LLM-based systems. Experienced in the full lifecycle of models applied to aerial imagery, including fine-tuning, evaluation, MLOps, and spatial analysis, as well as developing Python APIs and services to deploy AI solutions into production products.',
    pt: 'Engenheiro de Computação pela UFSC, com atuação em Visão Computacional, Deep Learning e sistemas baseados em LLMs. Tenho experiência no ciclo completo de modelos aplicados a imagens aéreas, incluindo fine-tuning, avaliação, MLOps e análise espacial, além de desenvolver APIs e serviços em Python para levar soluções de IA a produtos em produção.',
  },
  partLeftTitle: {
    en: 'Part AI & Computer Vision',
    pt: 'Parte IA e Visão Computacional',
  },
  partLeftItems: [
    {
      en: 'PyTorch, OpenCV, YOLO and U-Net',
      pt: 'PyTorch, OpenCV, YOLO e U-Net',
    },
    {
      en: 'Fine-tuning and blind-test evaluation on aerial imagery',
      pt: 'Fine-tuning e avaliação em imagens aéreas',
    },
    {
      en: 'LLMs, RAG, LangChain and multi-agent workflows',
      pt: 'LLMs, RAG, LangChain e fluxos multi-agente',
    },
    {
      en: 'Spatial analysis and computational geometry (GIS)',
      pt: 'Análise espacial e geometria computacional (GIS)',
    },
    {
      en: 'Experiment tracking and versioning with MLflow',
      pt: 'Rastreamento e versionamento de experimentos com MLflow',
    },
  ],
  partRightTitle: { en: 'Part coder', pt: 'Parte código' },
  partRightItems: [
    {
      en: 'Python and SQL',
      pt: 'Python e SQL',
    },
    {
      en: 'FastAPI, Pydantic and automated tests with pytest',
      pt: 'FastAPI, Pydantic e testes automatizados com pytest',
    },
    {
      en: 'PostgreSQL and ChromaDB vector search',
      pt: 'PostgreSQL e busca vetorial com ChromaDB',
    },
    {
      en: 'Docker, GitHub Actions, Git, GitHub and Linux',
      pt: 'Docker, GitHub Actions, Git, GitHub e Linux',
    },
    {
      en: 'Shipping models inside real web applications',
      pt: 'Colocar modelos em produção em aplicações web',
    },
  ],
  experienceTitle: { en: 'Experience', pt: 'Experiência' },
  storyTitle: { en: 'My journey', pt: 'Minha trajetória' },
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Global Drones',
    position: {
      en: 'Junior AI & Computer Vision Engineer',
      pt: 'Engenheiro de IA e Visão Computacional Júnior',
    },
    period: { en: 'May 2026 to Dec 2026', pt: 'mai/2026 a dez/2026' },
    location: { en: 'Araranguá, SC', pt: 'Araranguá, SC' },
    companyUrl: 'https://globaldrones.com.br/',
    highlights: [
      {
        en: 'Cetacean identification: led the Python and Docker web app for biologists using YOLO, OpenCV, ConvNeXt and ChromaDB (95.2% Top-10 and 81.3% Rank-1 accuracy).',
        pt: 'Identificação de cetáceos: liderei a aplicação web em Python e Docker para biólogos com YOLO, OpenCV, ConvNeXt e ChromaDB (95,2% Top-10 e 81,3% Rank-1).',
      },
      {
        en: 'Weed detection and segmentation: fine-tuned PyTorch, YOLO and U-Net models tracked with MLflow (90.1% F1-score in blind testing).',
        pt: 'Detecção e segmentação de plantas daninhas: fine-tuning com PyTorch, YOLO e U-Net versionados no MLflow (90,1% de F1 em teste cego).',
      },
      {
        en: 'Crop rows and gaps: coordinated the Python solution (OpenCV, NumPy and spatial analysis) to map rows and detect planting gaps (>90% coverage).',
        pt: 'Linhas e falhas de plantio: coordenei a solução em Python (OpenCV, NumPy e análise espacial) com mais de 90% de cobertura.',
      },
    ],
  },
  {
    company: 'Global Drones',
    position: {
      en: 'AI & Backend Intern',
      pt: 'Estagiário de IA e Backend',
    },
    period: { en: 'Sep 2025 to May 2026', pt: 'set/2025 a mai/2026' },
    location: { en: 'Araranguá, SC', pt: 'Araranguá, SC' },
    companyUrl: 'https://globaldrones.com.br/',
    highlights: [
      {
        en: 'UAV spot spraying (1st author at SIBGRAPI 2026): built a computational geometry and spatial analysis algorithm converting weed detections into optimized flight polygons (~50% fewer turnaround maneuvers).',
        pt: 'Pulverização localizada com drones (1º autor no SIBGRAPI 2026): desenvolvi algoritmo de geometria computacional e análise espacial que converte detecções em polígonos otimizados de voo (~50% menos manobras de retorno).',
      },
      {
        en: 'GitHub Code Review Bot: automated PR reviews in GitHub Actions with a multi-agent architecture (LLM-as-a-Judge) and RAG using LangChain (~5 h/week saved).',
        pt: 'Bot de Code Review no GitHub: automatizei revisões de pull requests no GitHub Actions com arquitetura multi-agente (LLM-as-a-Judge) e RAG em LangChain (~5 h/semana economizadas).',
      },
      {
        en: 'Weekly reporting web app: built a FastAPI, Pydantic, pytest and PostgreSQL system integrated with GitHub to generate PDF reports with charts and automated LLM summaries (~4 h/week saved).',
        pt: 'Aplicação web de reporte semanal: sistema em FastAPI, Pydantic, pytest e PostgreSQL integrado ao GitHub para gerar relatórios PDF com gráficos e resumo automático via LLM (~4 h/semana economizadas).',
      },
    ],
  },
  {
    company: 'Quizlet',
    position: { en: 'Content Creator', pt: 'Content Creator' },
    period: { en: 'Jun 2024 to Jul 2025', pt: 'jun/2024 a jul/2025' },
    location: { en: 'Remote', pt: 'Remoto' },
    companyUrl: 'https://quizlet.com',
    highlights: [
      {
        en: 'Created study materials in English covering Computer Science and Mathematics for the platform global user base.',
        pt: 'Criei materiais de estudo em inglês sobre Ciência da Computação e Matemática para a base global da plataforma.',
      },
    ],
  },
  {
    company: 'LabTeC (UFSC)',
    position: { en: 'Research Intern', pt: 'Estagiário de Pesquisa' },
    period: { en: 'Feb 2023 to Jun 2024', pt: 'fev/2023 a jun/2024' },
    location: { en: 'Araranguá, SC', pt: 'Araranguá, SC' },
    highlights: [
      {
        en: 'Developed interactive augmented reality solutions for teaching mathematics and chemistry in public schools (MCTI-funded project).',
        pt: 'Desenvolvi soluções interativas em realidade aumentada para o ensino de matemática e química em escolas públicas (projeto financiado pelo MCTI).',
      },
    ],
  },
];

export const EDUCATION = {
  institution: {
    en: 'Federal University of Santa Catarina (UFSC)',
    pt: 'Universidade Federal de Santa Catarina (UFSC)',
  },
  degree: {
    en: 'B.Sc. in Computer Engineering',
    pt: 'Bacharelado em Engenharia de Computação',
  },
  period: '2022.2 a 2026.2',
};
