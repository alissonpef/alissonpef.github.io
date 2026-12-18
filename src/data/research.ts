import type { ResearchItem } from '../types';
import { PROFILE } from './profile';

export const RESEARCH_ITEMS: ResearchItem[] = [
  {
    id: 'sibgrapi-2026',
    title: {
      en: 'Optimizing UAV Spot Spraying via Adaptive Rectangular Decomposition',
      pt: 'Optimizing UAV Spot Spraying via Adaptive Rectangular Decomposition',
    },
    subtitle: {
      en: 'First author · SIBGRAPI 2026 (IEEE)',
      pt: 'Primeiro autor · SIBGRAPI 2026 (IEEE)',
    },
    year: '2026',
    description: {
      en: 'Computational geometry algorithm that converts weed detections into flight-optimized spraying polygons for agricultural drones, reducing aircraft turnaround maneuvers by ~50%.',
      pt: 'Algoritmo de geometria computacional que converte detecções de plantas daninhas em polígonos otimizados de voo para drones agrícolas, reduzindo em ~50% as manobras de retorno da aeronave.',
    },
    coverImage: '/images/research/sibgrapi-cover.png',
    coverFit: 'contain',
    link: PROFILE.paper.doi,
  },
  {
    id: 'ufsc-certificate',
    title: {
      en: 'Academic Performance Certificate (10.0)',
      pt: 'Certificado de Desempenho Acadêmico (10,0)',
    },
    subtitle: {
      en: 'UFSC · Computer Engineering (2024.2)',
      pt: 'UFSC · Engenharia de Computação (2024.2)',
    },
    year: '2024',
    description: {
      en: 'Recognition from the Federal University of Santa Catarina for achieving the maximum performance index (10.0) in the Computer Engineering program in 2024.2.',
      pt: 'Reconhecimento da Universidade Federal de Santa Catarina pela obtenção do índice de aproveitamento máximo (10,0) no curso de Engenharia de Computação em 2024.2.',
    },
    coverImage: '/images/research/ufsc-certificate.png',
    coverFit: 'contain',
    link: PROFILE.certificateUrl,
  },
];
