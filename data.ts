import { DocumentContent } from './types';

export const DOCUMENTS: DocumentContent[] = [
  {
    id: '1',
    title: 'Devoir n°1: Sciences Physiques (Plastiques)',
    category: 'Exam',
    level: 'Terminales L2',
    description: 'Devoir portant sur le raffinage, la polymérisation et l\'impact environnemental des plastiques au Sénégal.',
    content: '',   // ← vidé : le vrai contenu vient maintenant du .txt
    pdfFile: 'devoir-n1-plastiques-2025-2026.pdf',
    summaryFile: 'devoir-n1-plastiques-2025-2026.txt',
    tags: ['Polymères', 'Sénégal', 'Environnement']
  },
  {
    id: '2',
    title: 'Acides et Bases Faibles: Fiche Cours',
    category: 'Chemistry',
    level: 'Terminale S2/L2',
    description: 'Je retiens sur les acides faibles, bases faibles et le calcul du pH.',
    content: ' télécharger ci-dessus',
    pdfFile: 'acides-bases-faibles-fiche-cours.pdf',
    summaryFile: 'acides-bases-faibles-fiche-cours.txt',
    tags: ['Chimie', 'pH', 'Acide-Base']
  },
  {
    id: '3',
    title: 'Oscillation Électrique Libre (Circuit LC)',
    category: 'Physics',
    level: 'Terminale S2',
    description: 'Cours et exercices sur la décharge d\'un condensateur dans une bobine.',
    content: '',
    pdfFile: 'oscillation-circuit-lc.pdf',
    summaryFile: 'oscillation-circuit-lc.txt',
    tags: ['Électricité', 'Oscillations', 'LC']
  },
  {
    id: '4',
    title: 'Réactions Nucléaires: Fiche Complète',
    category: 'Physics',
    level: 'Terminale S2',
    description: 'Structure du noyau, radioactivité et lois de conservation.',
    content: '',
    pdfFile: 'reactions-nucleaires-fiche-complete.pdf',
    summaryFile: 'reactions-nucleaires-fiche-complete.txt',
    tags: ['Nucléaire', 'Radioactivité', 'Soddy']
  },
  {
    id: '5',
    title: 'Calendrier des Compositions 2025/2026',
    category: 'General',
    level: 'Tous Niveaux',
    description: 'Organisation des examens du premier semestre à l\'Académie de Pikine-Guédiawaye.',
    content: '',
    pdfFile: 'calendrier-compositions-2025-2026.pdf',
    summaryFile: 'calendrier-compositions-2025-2026.txt',
    tags: ['Calendrier', 'Examens', 'Pikine']
  },
   {
    id: '5',
    title: 'devoir-n2-plastiques-2025-2026',
    category: 'Chemistry',
    level: 'Tous Niveaux',
    description: 'devoir-n2-plastiques-2025-2026.',
    content: '',
    pdfFile: 'Devoir n 2 TL2.pdf',
    summaryFile: 'devoir-n1-plastiques-2025-2026.txt',
    tags: ['Cdevoir', 'Examens', 'terminale L2' ,  'Pikine']
  },
];