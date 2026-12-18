import type { ProjectItem } from '../types';

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'video-semantic-search',
    title: {
      en: 'Video Semantic Search (Ctrl+F)',
      pt: 'Busca Semântica em Vídeos (Ctrl+F)',
    },
    subtitle: {
      en: 'SigLIP 2, faster-whisper & ChromaDB',
      pt: 'SigLIP 2, faster-whisper e ChromaDB',
    },
    category: { en: 'Computer Vision', pt: 'Visão Computacional' },
    year: '2026',
    organization: 'Open Source',
    role: { en: 'Creator', pt: 'Criador' },
    summary: {
      en: 'Ctrl+F for videos: search moments in local MP4 files or YouTube videos using natural language, combining visual embeddings (SigLIP 2) and speech transcription (faster-whisper) in ChromaDB to jump directly to the exact timestamp.',
      pt: 'Um Ctrl+F para vídeos: busque momentos em arquivos MP4 locais ou vídeos do YouTube em linguagem natural, combinando embeddings visuais (SigLIP 2) e transcrição de fala (faster-whisper) no ChromaDB para pular direto ao timestamp exato.',
    },
    coverImage: '/images/projects/video-search.png',
    featuredOnHome: true,
    repoUrl: 'https://github.com/alissonpef/video_semantic_search',
    stack: [
      'Python',
      'SigLIP 2',
      'faster-whisper',
      'ChromaDB',
      'Computer Vision',
    ],
    metrics: [
      {
        value: 'SigLIP 2',
        label: { en: 'Visual embeddings', pt: 'Embeddings visuais' },
      },
      {
        value: 'Whisper',
        label: { en: 'Speech transcription', pt: 'Transcrição de fala' },
      },
      {
        value: 'Hybrid',
        label: { en: 'Exact timestamp jump', pt: 'Salto ao timestamp' },
      },
    ],
    sections: [
      {
        title: {
          en: 'Searching both what is seen and what is said',
          pt: 'Buscando o que se vê e o que se fala',
        },
        body: [
          {
            en: 'Indexes video frames with SigLIP 2 alongside spoken transcripts from faster-whisper inside ChromaDB, enabling natural-language queries in Portuguese or English that jump directly to the matching moment.',
            pt: 'Indexa quadros de vídeo com SigLIP 2 junto às transcrições de fala do faster-whisper no ChromaDB, permitindo buscas em linguagem natural (português ou inglês) que vão direto ao momento exato.',
          },
        ],
      },
    ],
  },
  {
    slug: 'road-inspection-gis',
    title: {
      en: 'ViaSight · Road Inspection GIS',
      pt: 'ViaSight · Inspeção Viária GIS',
    },
    subtitle: {
      en: 'RF-DETR, U-Net & PostGIS',
      pt: 'RF-DETR, U-Net e PostGIS',
    },
    category: { en: 'Computer Vision', pt: 'Visão Computacional' },
    year: '2026',
    organization: 'Open Source',
    role: { en: 'Creator', pt: 'Criador' },
    summary: {
      en: 'Georeferenced road pavement inspection platform combining RF-DETR defect detection, U-Net segmentation, ONNX Runtime inference, spatial deduplication in PostGIS, and human-in-the-loop review on an interactive health map.',
      pt: 'Plataforma georreferenciada de inspeção de patologias em pavimentos rodoviários com detecção RF-DETR, segmentação U-Net, inferência ONNX Runtime, deduplicação espacial em PostGIS e revisão human-in-the-loop em mapa de saúde viária.',
    },
    coverImage: '/images/projects/road-inspection.png',
    featuredOnHome: true,
    repoUrl: 'https://github.com/alissonpef/road_inspection_gis',
    stack: ['Python', 'RF-DETR', 'U-Net', 'PostGIS', 'ONNX Runtime', 'GIS'],
    metrics: [
      {
        value: 'RF-DETR',
        label: { en: 'Damage detection', pt: 'Detecção de danos' },
      },
      {
        value: 'U-Net',
        label: { en: 'Pixel segmentation', pt: 'Segmentação' },
      },
      {
        value: 'PostGIS',
        label: { en: 'Spatial health map', pt: 'Mapa espacial' },
      },
    ],
    sections: [
      {
        title: {
          en: 'From raw frames to a spatial health map',
          pt: 'De imagens brutas a um mapa de saúde viária',
        },
        body: [
          {
            en: 'Combines transformer-based detection (RF-DETR) with dense segmentation (U-Net) to locate road defects, stores georeferenced geometries in PostGIS, and supports human-in-the-loop verification before exporting final GeoJSON inspection maps.',
            pt: 'Combina detecção baseada em transformers (RF-DETR) com segmentação densa (U-Net) para localizar defeitos no pavimento, persiste geometrias georreferenciadas no PostGIS e oferece revisão human-in-the-loop antes de exportar os mapas em GeoJSON.',
          },
        ],
      },
    ],
  },
  {
    slug: 'uav-spot-spraying',
    title: {
      en: 'Spot Spraying Polygons (SIBGRAPI 2026)',
      pt: 'Spot Spraying Polygons (SIBGRAPI 2026)',
    },
    subtitle: {
      en: 'Computational geometry & GIS · IEEE',
      pt: 'Geometria computacional e GIS · IEEE',
    },
    category: { en: 'Research & GIS', pt: 'Pesquisa e GIS' },
    year: '2026',
    organization: 'Global Drones / UFSC',
    role: { en: 'First Author & Creator', pt: 'Primeiro Autor e Criador' },
    summary: {
      en: 'Adaptive Minimum Rotated Rectangle decomposition algorithm, CLI and Streamlit app that turns weed detections into flight-optimized spraying polygons for agricultural drones, cutting turnaround maneuvers by ~50%.',
      pt: 'Algoritmo de decomposição retangular adaptativa, CLI geoespacial e app Streamlit que converte detecções de plantas daninhas em polígonos otimizados para drones agrícolas, reduzindo em ~50% as manobras de retorno.',
    },
    coverImage: '/images/projects/spot-spraying.png',
    coverFit: 'contain',
    featuredOnHome: true,
    paperUrl: 'https://doi.org/10.1109/sibgrapi72550.2026.11799183',
    repoUrl: 'https://github.com/alissonpef/spot_spraying_polygons',
    stack: [
      'Python',
      'Shapely',
      'GeoPandas',
      'GIS',
      'Computational Geometry',
      'Streamlit',
    ],
    metrics: [
      {
        value: '~50%',
        label: {
          en: 'Fewer turnaround maneuvers',
          pt: 'Menos manobras de retorno',
        },
      },
      {
        value: '1st',
        label: { en: 'Author at SIBGRAPI 2026', pt: 'Autor no SIBGRAPI 2026' },
      },
      {
        value: 'IEEE',
        label: { en: 'Peer-reviewed DOI', pt: 'Publicado com DOI IEEE' },
      },
    ],
    sections: [
      {
        title: {
          en: 'Why fixed grids waste battery',
          pt: 'Por que grades fixas desperdiçam bateria',
        },
        body: [
          {
            en: 'Converting weed masks into standard fixed grids fragments clusters into dozens of tiny cells, forcing agricultural drones into excessive turns and wasted battery. Adaptive Rectangular Decomposition merges spatial detections into compact, swath-aligned polygons aligned with the flight trajectory.',
            pt: 'Converter máscaras de plantas daninhas em grades fixas fragmenta manchas em dezenas de células pequenas, forçando o drone a realizar muitas curvas. A Decomposição Retangular Adaptativa agrupa as detecções em polígonos compactos alinhados à trajetória de voo.',
          },
        ],
      },
    ],
  },
  {
    slug: 'agent-memory-mcp',
    title: {
      en: 'Memkeep · Agent Memory MCP',
      pt: 'Memkeep · Agent Memory MCP',
    },
    subtitle: {
      en: 'Local-first memory for coding agents',
      pt: 'Memória local-first para agentes de código',
    },
    category: { en: 'LLMs & Agents', pt: 'LLMs e Agentes' },
    year: '2026',
    organization: 'Open Source',
    role: { en: 'Creator', pt: 'Criador' },
    summary: {
      en: 'Local-first unified memory layer for coding agents (Claude Code, Codex, Gemini CLI and Antigravity) with incremental session ingestion, automatic secret redaction, hybrid search, and an MCP server with handoff.',
      pt: 'Camada de memória unificada local-first para agentes de código (Claude Code, Codex CLI, Gemini CLI e Antigravity), com ingestão incremental de sessões, redação automática de segredos, busca híbrida e servidor MCP com handoff.',
    },
    coverImage: '/images/projects/agent-memory.png',
    repoUrl: 'https://github.com/alissonpef/agent_memory_mcp',
    stack: ['Python', 'MCP', 'Hybrid Search', 'LLMs', 'AI Agents'],
    metrics: [
      {
        value: 'MCP',
        label: { en: 'Standard agent server', pt: 'Servidor MCP padrão' },
      },
      {
        value: 'Local',
        label: { en: 'Privacy-first storage', pt: 'Armazenamento local' },
      },
      {
        value: 'Safe',
        label: { en: 'Automatic secret redaction', pt: 'Redação de segredos' },
      },
    ],
    sections: [
      {
        title: {
          en: 'Shared context across coding agents',
          pt: 'Contexto compartilhado entre agentes',
        },
        body: [
          {
            en: 'Ingests coding sessions incrementally, redacts sensitive secrets before storage, and exposes hybrid search and clean handoffs over the Model Context Protocol (MCP).',
            pt: 'Faz ingestão incremental das sessões, remove segredos sensíveis antes de salvar e expõe busca híbrida e handoff limpo via Model Context Protocol (MCP).',
          },
        ],
      },
    ],
  },
  {
    slug: 'whisper-transcriber',
    title: {
      en: 'Whisper Transcriber',
      pt: 'Whisper Transcriber',
    },
    subtitle: {
      en: 'faster-whisper & llama.cpp · Local-first',
      pt: 'faster-whisper e llama.cpp · Local-first',
    },
    category: { en: 'LLMs & Agents', pt: 'LLMs e Agentes' },
    year: '2026',
    organization: 'Open Source',
    role: { en: 'Creator', pt: 'Criador' },
    summary: {
      en: 'Local-first voice dictation and desktop assistant for Linux, Windows and macOS that transcribes speech offline with faster-whisper and rewrites or answers questions using a local LLM via llama.cpp.',
      pt: 'Ditado por voz e assistente desktop local-first para Linux, Windows e macOS que transcreve fala offline com faster-whisper e reescreve textos ou responde perguntas usando LLM local via llama.cpp.',
    },
    coverImage: '/images/projects/whisper.png',
    repoUrl: 'https://github.com/alissonpef/whisper_transcriber',
    stack: ['Python', 'faster-whisper', 'llama.cpp', 'Tkinter', 'Linux'],
    sections: [
      {
        title: { en: 'Offline voice workflow', pt: 'Fluxo de voz offline' },
        body: [
          {
            en: 'Triggers a lightweight desktop popup to transcribe speech locally with faster-whisper and optionally refine or answer questions with llama.cpp.',
            pt: 'Abre um popup leve no desktop para transcrever fala localmente com faster-whisper e, opcionalmente, reescrever ou responder perguntas com llama.cpp.',
          },
        ],
      },
    ],
  },
];

export const getProjectBySlug = (slug: string): ProjectItem | undefined =>
  PROJECTS.find((item) => item.slug === slug);
