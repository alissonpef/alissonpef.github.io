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
  website: 'https://alissonpef.github.io/',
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
  themes: ['light', 'dark', 'dracula', 'procyon', 'night'],
};

const CONFIG = {
  github: {
    username: 'alissonpef',
  },
  base: '/',
  projects: {
    github: {
      display: true,
      header: 'Github Projects',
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
  },
  skills: [
    'Python',
    'TypeScript',
    'JavaScript',
    'SQL',
    'PyTorch',
    'YOLO',
    'U-Net',
    'OpenCV',
    'LLMs',
    'RAG',
    'Agents (LLM-as-a-Judge)',
    'LangChain',
    'FastAPI',
    'Pydantic',
    'Node.js',
    'Express.js',
    'pytest',
    'PostgreSQL',
    'ChromaDB',
    'Docker',
    'Git',
    'GitHub',
    'GitHub Actions',
    'Linux',
  ],
  experiences: [
    {
      company: 'Global Drones',
      position: 'AI & Computer Vision Engineer',
      from: 'May 2026',
      to: 'Present',
      companyLink: 'https://globaldrones.com.br/',
    },
    {
      company: 'Global Drones',
      position: 'AI & Backend Intern',
      from: 'September 2025',
      to: 'May 2026',
      companyLink: 'https://globaldrones.com.br/',
    },
    {
      company: 'Quizlet',
      position: 'Content Creator (Freelance)',
      from: 'June 2024',
      to: 'July 2025',
      companyLink: 'https://quizlet.com',
    },
    {
      company: 'LabTeC - UFSC',
      position: 'Research Intern',
      from: 'February 2023',
      to: 'June 2024',
      companyLink: '',
    },
  ],
  certifications: [
    {
      name: 'Academic Performance Certificate',
      body: 'Federal University of Santa Catarina (UFSC) - Maximum performance index (10.00) in the 2024.2 semester',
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
  footer: `Made with ❤️ by <b>Alisson Pereira</b>`,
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
      header: 'Projetos do Github',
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
  },
  skills: [
    'Python',
    'TypeScript',
    'JavaScript',
    'SQL',
    'PyTorch',
    'YOLO',
    'U-Net',
    'OpenCV',
    'LLMs',
    'RAG',
    'Agentes (LLM-as-a-Judge)',
    'LangChain',
    'FastAPI',
    'Pydantic',
    'Node.js',
    'Express.js',
    'pytest',
    'PostgreSQL',
    'ChromaDB',
    'Docker',
    'Git',
    'GitHub',
    'GitHub Actions',
    'Linux',
  ],
  experiences: [
    {
      company: 'Global Drones',
      position: 'Engenheiro de IA e Visão Computacional',
      from: 'Maio 2026',
      to: 'Presente',
      companyLink: 'https://globaldrones.com.br/',
    },
    {
      company: 'Global Drones',
      position: 'Estagiário de IA e Backend',
      from: 'Setembro 2025',
      to: 'Maio 2026',
      companyLink: 'https://globaldrones.com.br/',
    },
    {
      company: 'Quizlet',
      position: 'Content Creator (Freelance)',
      from: 'Junho 2024',
      to: 'Julho 2025',
      companyLink: 'https://quizlet.com',
    },
    {
      company: 'LabTeC - UFSC',
      position: 'Estagiário de Pesquisa',
      from: 'Fevereiro 2023',
      to: 'Junho 2024',
      companyLink: '',
    },
  ],
  certifications: [
    {
      name: 'Certificado de Desempenho Acadêmico',
      body: 'Universidade Federal de Santa Catarina (UFSC) - Índice de aproveitamento máximo (10,00) no semestre 2024.2',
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
  footer: `Feito com ❤️ por <b>Alisson Pereira</b>`,
  enablePWA: true,
};

export default CONFIG;
