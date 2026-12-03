const EXCLUDED_REPOS = [
  'alissonpef/alissonpef.github.io',
  'alissonpef/alissonpef',
  'alissonpef/Curso.dev',
  'alissonpef/Backend_OneBitCode',
  'alissonpef/JavaScript_Rocketseat',
  'alissonpef/Python_OneBitCode',
  'alissonpef/Fullstack_Rocketseat',
];

const SOCIAL = {
  linkedin: 'alisson-pereira-ferreira',
  x: '',
  mastodon: '',
  researchGate: '',
  facebook: '',
  instagram: 'alissonpef',
  reddit: '',
  threads: '',
  youtube: '',
  udemy: '',
  dribbble: '',
  behance: '',
  medium: '',
  dev: '',
  stackoverflow: '',
  discord: '',
  telegram: '',
  website: '',
  phone: '',
  email: 'alissonpef@gmail.com',
};

const PAPER_TITLE =
  'Optimizing UAV Spot Spraying via Adaptive Rectangular Decomposition';
const PAPER_LINK =
  'http://sibgrapi.sid.inpe.br/col/sid.inpe.br/sibgrapi/2026/08.31.19.25/doc/thisInformationItemHomePage.html';
const PAPER_CONFERENCE =
  'SIBGRAPI 2026 (Conference on Graphics, Patterns and Images)';
const ACADEMIC_CERTIFICATE_LINK =
  'https://drive.google.com/file/d/1DXtN-G6XoN93iLX3bdeRkKgREhiDM80P/view?usp=sharing';

const THEME_CONFIG = {
  defaultTheme: 'dark',
  disableSwitch: false,
  respectPrefersColorScheme: true,
  displayAvatarRing: true,
  themes: ['light', 'dark'],
};

const CONFIG = {
  github: {
    username: 'alissonpef',
  },
  base: '/',
  projects: {
    github: {
      display: true,
      header: 'GitHub Projects',
      mode: 'automatic',
      automatic: {
        sortBy: 'stars',
        limit: 1000,
        exclude: {
          forks: false,
          projects: EXCLUDED_REPOS,
        },
      },
      manual: {
        projects: [],
      },
    },
    external: {
      header: 'My Projects',
      projects: [],
    },
  },
  seo: {
    title: 'Portfolio of Alisson Pereira Ferreira',
    description:
      'AI & Computer Vision Engineer at Global Drones | PyTorch, YOLO, OpenCV, LLMs & RAG | First author at SIBGRAPI 2026 | Computer Engineer (UFSC)',
    imageURL: '/logo512.png',
  },
  social: SOCIAL,
  resume: {
    fileUrl: '/resume.pdf',
    fileName: 'resume-alisson-pereira.pdf',
  },
  about: {
    title: 'About me',
    summary:
      "I'm a Computer Engineer from UFSC and an AI & Computer Vision Engineer at Global Drones. I fine-tune and evaluate computer vision models (PyTorch, YOLO, U-Net, OpenCV) on high-resolution aerial imagery, with MLOps (MLflow) to track and version experiments, build LLM systems with RAG and vector search, and write the Python and TypeScript backends that put these models into production.",
  },
  profile: {
    name: 'Alisson Pereira Ferreira',
    bio: 'AI & Computer Vision Engineer',
    location: 'Araranguá, SC, Brazil',
    company: 'Global Drones',
  },
  skills: [
    {
      category: 'Languages',
      items: ['Python', 'TypeScript', 'JavaScript', 'SQL'],
    },
    {
      category: 'AI & Computer Vision',
      items: [
        'PyTorch',
        'YOLO',
        'U-Net',
        'OpenCV',
        'LLMs',
        'RAG',
        'Agents (LLM-as-a-Judge)',
        'LangChain',
      ],
    },
    {
      category: 'MLOps & Infra',
      items: ['MLflow', 'Docker', 'GitHub Actions'],
    },
    {
      category: 'Backend',
      items: ['FastAPI', 'Pydantic', 'pytest', 'Node.js', 'Express.js'],
    },
    {
      category: 'Databases',
      items: ['PostgreSQL', 'ChromaDB (Vector DB)'],
    },
    {
      category: 'Tools & Technologies',
      items: ['Git', 'GitHub', 'Linux'],
    },
  ],
  experiences: [
    {
      company: 'Global Drones',
      position: 'AI & Computer Vision Engineer',
      description: [
        'Lead developer of a web platform that identifies cetaceans in aerial photos, with 95.2% Top-10 and 81.3% Rank-1 accuracy (YOLO, OpenCV, ChromaDB, SuperPoint/LightGlue).',
        'Fine-tuned YOLO and U-Net models for weed detection and segmentation on high-resolution aerial imagery, reaching 90.1% F1 on a blind test.',
        'Built an algorithm that finds crop rows and planting gaps without labeled data (over 90% coverage).',
      ],
      from: 'May 2026',
      to: 'Present',
      companyLink: 'https://globaldrones.com.br/',
    },
    {
      company: 'Global Drones',
      position: 'AI & Backend Intern',
      description: [
        'Developed APIs in FastAPI and Node.js/TypeScript with Pydantic validation, pytest tests, PostgreSQL and Docker.',
        'First author of the SIBGRAPI 2026 paper: an algorithm that cuts return maneuvers in drone spot spraying by about 50%.',
        'Built a multi-agent code-review bot (GitHub Actions, RAG) that saves about 5 h/week of tech-lead time, and a weekly reporting app that saves about 4 h/week.',
      ],
      from: 'September 2025',
      to: 'May 2026',
      companyLink: 'https://globaldrones.com.br/',
    },
    {
      company: 'Quizlet',
      position: 'Content Creator',
      description: [
        'Wrote English study material on Computer Science and Mathematics for a platform with millions of users.',
      ],
      from: 'June 2024',
      to: 'July 2025',
      companyLink: 'https://quizlet.com',
    },
    {
      company: 'LabTeC - UFSC',
      position: 'Research Intern',
      description: [
        'Built augmented-reality apps for teaching math and chemistry in public schools, in a project funded by MCTI.',
      ],
      from: 'February 2023',
      to: 'June 2024',
      companyLink: '',
    },
  ],
  certifications: [
    {
      name: 'Academic Performance Certificate',
      body: 'Federal University of Santa Catarina (UFSC) - Maximum performance index (10.0) in the 2024.2 semester',
      year: '2024.2',
      link: ACADEMIC_CERTIFICATE_LINK,
    },
  ],
  educations: [
    {
      institution: 'Federal University of Santa Catarina (UFSC)',
      degree: 'B.Sc. Computer Engineering',
      from: '2022.2',
      to: '2026.2',
    },
  ],
  publications: [
    {
      title: PAPER_TITLE,
      conferenceName: PAPER_CONFERENCE,
      link: PAPER_LINK,
      description:
        'First author. Computational geometry algorithm that converts weed detections into flight-optimized spraying polygons for agricultural drones, reducing return maneuvers by ~50% compared with a fixed grid.',
    },
  ],
  googleAnalytics: {
    id: 'G-KB0HCLBJ9M',
  },
  hotjar: { id: '', snippetVersion: 6 },
  themeConfig: THEME_CONFIG,
  footer: `© 2026 Alisson Pereira Ferreira`,
  enablePWA: true,
};

export const CONFIG_PTBR = {
  github: {
    username: 'alissonpef',
  },
  base: '/',
  projects: {
    github: {
      display: true,
      header: 'Projetos do GitHub',
      mode: 'automatic',
      automatic: {
        sortBy: 'stars',
        limit: 1000,
        exclude: {
          forks: false,
          projects: EXCLUDED_REPOS,
        },
      },
      manual: {
        projects: [],
      },
    },
    external: {
      header: 'Meus Projetos',
      projects: [],
    },
  },
  seo: {
    title: 'Portfólio de Alisson Pereira Ferreira',
    description:
      'Engenheiro de IA e Visão Computacional na Global Drones | PyTorch, YOLO, OpenCV, LLMs e RAG | 1º autor no SIBGRAPI 2026 | Engenheiro de Computação (UFSC)',
    imageURL: '/logo512.png',
  },
  social: SOCIAL,
  resume: {
    fileUrl: '/curriculo.pdf',
    fileName: 'resume-alisson-pereira-ptbr.pdf',
  },
  about: {
    title: 'Sobre mim',
    summary:
      'Sou Engenheiro de Computação pela UFSC e Engenheiro de IA e Visão Computacional na Global Drones. Faço fine-tuning e avalio modelos de visão computacional (PyTorch, YOLO, U-Net, OpenCV) em imagens aéreas de alta resolução, com MLOps (MLflow) para rastrear e versionar os experimentos, construo sistemas com LLMs, RAG e busca vetorial, e desenvolvo os backends em Python e TypeScript que colocam esses modelos em produção.',
  },
  profile: {
    name: 'Alisson Pereira Ferreira',
    bio: 'Engenheiro de IA e Visão Computacional',
    location: 'Araranguá, SC, Brasil',
    company: 'Global Drones',
  },
  skills: [
    {
      category: 'Linguagens',
      items: ['Python', 'TypeScript', 'JavaScript', 'SQL'],
    },
    {
      category: 'IA & Visão Computacional',
      items: [
        'PyTorch',
        'YOLO',
        'U-Net',
        'OpenCV',
        'LLMs',
        'RAG',
        'Agentes (LLM-as-a-Judge)',
        'LangChain',
      ],
    },
    {
      category: 'MLOps & Infra',
      items: ['MLflow', 'Docker', 'GitHub Actions'],
    },
    {
      category: 'Backend',
      items: ['FastAPI', 'Pydantic', 'pytest', 'Node.js', 'Express.js'],
    },
    {
      category: 'Banco de Dados',
      items: ['PostgreSQL', 'ChromaDB (Banco Vetorial)'],
    },
    {
      category: 'Ferramentas e Tecnologias',
      items: ['Git', 'GitHub', 'Linux'],
    },
  ],
  experiences: [
    {
      company: 'Global Drones',
      position: 'Engenheiro de IA e Visão Computacional',
      description: [
        'Desenvolvedor líder de uma plataforma web que identifica cetáceos em fotos aéreas, com 95,2% de acurácia Top-10 e 81,3% Rank-1 (YOLO, OpenCV, ChromaDB, SuperPoint/LightGlue).',
        'Fine-tuning de modelos YOLO e U-Net para detecção e segmentação de plantas daninhas em imagens aéreas de alta resolução, com 90,1% de F1 em teste cego.',
        'Criei um algoritmo que encontra linhas e falhas de plantio sem dados rotulados (mais de 90% de cobertura).',
      ],
      from: 'Maio 2026',
      to: 'Presente',
      companyLink: 'https://globaldrones.com.br/',
    },
    {
      company: 'Global Drones',
      position: 'Estagiário de IA e Backend',
      description: [
        'Desenvolvi APIs em FastAPI e Node.js/TypeScript com validação via Pydantic, testes com pytest, PostgreSQL e Docker.',
        '1º autor do artigo do SIBGRAPI 2026: algoritmo que reduz em cerca de 50% as manobras de retorno na pulverização localizada com drones.',
        'Criei um bot de code review multi-agente (GitHub Actions, RAG) que economiza cerca de 5 h/semana da liderança técnica, e um app de reporte semanal que economiza cerca de 4 h/semana.',
      ],
      from: 'Setembro 2025',
      to: 'Maio 2026',
      companyLink: 'https://globaldrones.com.br/',
    },
    {
      company: 'Quizlet',
      position: 'Content Creator',
      description: [
        'Produzi material de estudo em inglês sobre Ciência da Computação e Matemática para uma plataforma com milhões de usuários.',
      ],
      from: 'Junho 2024',
      to: 'Julho 2025',
      companyLink: 'https://quizlet.com',
    },
    {
      company: 'LabTeC - UFSC',
      position: 'Estagiário de Pesquisa',
      description: [
        'Desenvolvi aplicativos de realidade aumentada para o ensino de matemática e química em escolas públicas, em projeto financiado pelo MCTI.',
      ],
      from: 'Fevereiro 2023',
      to: 'Junho 2024',
      companyLink: '',
    },
  ],
  certifications: [
    {
      name: 'Certificado de Desempenho Acadêmico',
      body: 'Universidade Federal de Santa Catarina (UFSC) - Índice de aproveitamento máximo (10.0) no semestre 2024.2',
      year: '2024.2',
      link: ACADEMIC_CERTIFICATE_LINK,
    },
  ],
  educations: [
    {
      institution: 'Universidade Federal de Santa Catarina (UFSC)',
      degree: 'Bacharelado em Engenharia de Computação',
      from: '2022.2',
      to: '2026.2',
    },
  ],
  publications: [
    {
      title: PAPER_TITLE,
      conferenceName: PAPER_CONFERENCE,
      link: PAPER_LINK,
      description:
        '1º autor. Algoritmo de geometria computacional que converte detecções de plantas daninhas em polígonos de pulverização otimizados para drones agrícolas, reduzindo as manobras de retorno em ~50% em relação a uma grade fixa.',
    },
  ],
  googleAnalytics: {
    id: 'G-KB0HCLBJ9M',
  },
  hotjar: { id: '', snippetVersion: 6 },
  themeConfig: THEME_CONFIG,
  footer: `© 2026 Alisson Pereira Ferreira`,
  enablePWA: true,
};

export default CONFIG;
