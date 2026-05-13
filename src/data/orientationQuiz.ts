// ═══════════════════════════════════════════════
// MyConcours AI — Orientation Quiz Data
// Test de personnalité pour orientation scolaire
// ═══════════════════════════════════════════════

export interface QuizQuestion {
  id: number;
  category: 'personality' | 'interests' | 'skills' | 'values' | 'workstyle';
  question: string;
  emoji: string;
  options: QuizOption[];
}

export interface QuizOption {
  text: string;
  scores: Record<ProfileType, number>;
}

export type ProfileType =
  | 'scientific'
  | 'business'
  | 'creative'
  | 'social'
  | 'technical'
  | 'literary';

export interface OrientationProfile {
  type: ProfileType;
  title: string;
  emoji: string;
  description: string;
  color: string;
  bgColor: string;
  strengths: string[];
  careers: string[];
  recommendedSchools: string[];
  matchPercentage?: number;
}

export const profileDefinitions: Record<ProfileType, OrientationProfile> = {
  scientific: {
    type: 'scientific',
    title: 'Esprit Scientifique',
    emoji: '🔬',
    description:
      'Vous êtes analytique, curieux et passionné par la découverte. Vous aimez résoudre des problèmes complexes et comprendre comment le monde fonctionne.',
    color: '#1e3a5f',
    bgColor: '#e8f0fe',
    strengths: ['Analyse', 'Logique', 'Rigueur', 'Curiosité', 'Résolution de problèmes'],
    careers: ['Médecin', 'Ingénieur R&D', 'Chercheur', 'Pharmacien', 'Data Scientist'],
    recommendedSchools: [
      'Faculté de Médecine',
      'EMI',
      'ENSIAS',
      'INPT',
      'Faculté des Sciences',
    ],
  },
  business: {
    type: 'business',
    title: 'Leader & Entrepreneur',
    emoji: '💼',
    description:
      'Vous avez l\'âme d\'un leader. Vous êtes ambitieux, stratégique et aimez relever des défis commerciaux. Le monde des affaires vous attire naturellement.',
    color: '#f7941d',
    bgColor: '#fff4e5',
    strengths: ['Leadership', 'Négociation', 'Stratégie', 'Communication', 'Vision'],
    careers: ['Manager', 'Consultant', 'Entrepreneur', 'Finance', 'Marketing'],
    recommendedSchools: [
      'ENCG',
      'ISCAE',
      'HEM',
      'EHTP',
      'Al Akhawayn University',
    ],
  },
  creative: {
    type: 'creative',
    title: 'Créatif & Visionnaire',
    emoji: '🎨',
    description:
      'Vous êtes imaginatif, original et aimez créer. Vous voyez le monde différemment et avez un sens esthétique développé.',
    color: '#8b5cf6',
    bgColor: '#f5f0ff',
    strengths: ['Créativité', 'Innovation', 'Design', 'Expression', 'Originalité'],
    careers: ['Architecte', 'Designer UX/UI', 'Artiste', 'Réalisateur', 'Graphiste'],
    recommendedSchools: [
      'ENA (Architecture)',
      'École des Beaux-Arts',
      'ESAV Marrakech',
      'Faculté des Lettres',
      'ISIC',
    ],
  },
  social: {
    type: 'social',
    title: 'Humaniste & Social',
    emoji: '🤝',
    description:
      'Vous êtes empathique, altruiste et passionné par l\'aide aux autres. Les relations humaines et l\'impact social sont au cœur de vos motivations.',
    color: '#22c55e',
    bgColor: '#f0fdf4',
    strengths: ['Empathie', 'Communication', 'Écoute', 'Collaboration', 'Pédagogie'],
    careers: ['Professeur', 'Psychologue', 'Avocat', 'Travailleur social', 'Médecin'],
    recommendedSchools: [
      'Faculté de Droit',
      'Faculté des Lettres',
      'ENS (Enseignement)',
      'ISPITS (Santé)',
      'FSJES',
    ],
  },
  technical: {
    type: 'technical',
    title: 'Technicien & Bâtisseur',
    emoji: '⚙️',
    description:
      'Vous aimez construire, programmer et manipuler la technologie. Vous êtes pragmatique et aimez voir des résultats concrets.',
    color: '#ef4444',
    bgColor: '#fef2f2',
    strengths: ['Technique', 'Précision', 'Programmation', 'Ingénierie', 'Adaptabilité'],
    careers: ['Développeur', 'Ingénieur', 'Technicien', 'Roboticien', 'DevOps'],
    recommendedSchools: [
      'ENSIAS',
      'EMI',
      'INPT',
      'ENSA',
      'EST (Écoles Supérieures de Technologie)',
    ],
  },
  literary: {
    type: 'literary',
    title: 'Penseur & Littéraire',
    emoji: '📚',
    description:
      'Vous êtes réfléchi, cultivé et passionné par les mots et les idées. L\'analyse, la philosophie et l\'expression écrite sont vos forces.',
    color: '#0ea5e9',
    bgColor: '#f0f9ff',
    strengths: ['Rédaction', 'Analyse critique', 'Culture générale', 'Rhétorique', 'Philosophie'],
    careers: ['Journaliste', 'Diplomate', 'Écrivain', 'Traducteur', 'Politologue'],
    recommendedSchools: [
      'ISIC (Journalisme)',
      'Faculté des Lettres',
      'ENA (Gouvernance)',
      'FSJES',
      'Al Akhawayn University',
    ],
  },
};

export const quizQuestions: QuizQuestion[] = [
  // ── Personality ──
  {
    id: 1,
    category: 'personality',
    question: 'Comment vos amis vous décriraient-ils ?',
    emoji: '🧠',
    options: [
      { text: 'Curieux et analytique', scores: { scientific: 3, business: 0, creative: 1, social: 0, technical: 2, literary: 1 } },
      { text: 'Ambitieux et déterminé', scores: { scientific: 0, business: 3, creative: 0, social: 1, technical: 1, literary: 0 } },
      { text: 'Créatif et rêveur', scores: { scientific: 0, business: 0, creative: 3, social: 1, technical: 0, literary: 2 } },
      { text: 'Empathique et à l\'écoute', scores: { scientific: 0, business: 1, creative: 1, social: 3, technical: 0, literary: 1 } },
    ],
  },
  {
    id: 2,
    category: 'personality',
    question: 'Face à un problème difficile, vous préférez :',
    emoji: '💡',
    options: [
      { text: 'Analyser les données et trouver la solution logique', scores: { scientific: 3, business: 1, creative: 0, social: 0, technical: 2, literary: 0 } },
      { text: 'Proposer une stratégie et diriger l\'équipe', scores: { scientific: 0, business: 3, creative: 0, social: 1, technical: 0, literary: 0 } },
      { text: 'Trouver une solution créative et originale', scores: { scientific: 0, business: 0, creative: 3, social: 0, technical: 1, literary: 1 } },
      { text: 'Discuter avec les autres pour trouver un consensus', scores: { scientific: 0, business: 1, creative: 0, social: 3, technical: 0, literary: 1 } },
    ],
  },
  {
    id: 3,
    category: 'personality',
    question: 'Quel type de livre vous attire le plus ?',
    emoji: '📖',
    options: [
      { text: 'Science-fiction ou documentaire scientifique', scores: { scientific: 3, business: 0, creative: 1, social: 0, technical: 2, literary: 1 } },
      { text: 'Biographie d\'entrepreneurs ou développement personnel', scores: { scientific: 0, business: 3, creative: 0, social: 1, technical: 0, literary: 1 } },
      { text: 'Roman d\'art, poésie ou fiction imaginative', scores: { scientific: 0, business: 0, creative: 2, social: 0, technical: 0, literary: 3 } },
      { text: 'Psychologie, philosophie ou société', scores: { scientific: 1, business: 0, creative: 1, social: 3, technical: 0, literary: 2 } },
    ],
  },

  // ── Interests ──
  {
    id: 4,
    category: 'interests',
    question: 'Quelle activité vous passionne le plus ?',
    emoji: '🎯',
    options: [
      { text: 'Expérimenter et faire des recherches', scores: { scientific: 3, business: 0, creative: 1, social: 0, technical: 2, literary: 0 } },
      { text: 'Gérer un projet ou créer une entreprise', scores: { scientific: 0, business: 3, creative: 1, social: 0, technical: 1, literary: 0 } },
      { text: 'Dessiner, concevoir ou écrire', scores: { scientific: 0, business: 0, creative: 3, social: 0, technical: 0, literary: 2 } },
      { text: 'Aider, enseigner ou accompagner', scores: { scientific: 0, business: 0, creative: 0, social: 3, technical: 0, literary: 1 } },
    ],
  },
  {
    id: 5,
    category: 'interests',
    question: 'Quel sujet pourriez-vous étudier pendant des heures ?',
    emoji: '⏰',
    options: [
      { text: 'Mathématiques, physique ou biologie', scores: { scientific: 3, business: 0, creative: 0, social: 0, technical: 2, literary: 0 } },
      { text: 'Économie, marketing ou finance', scores: { scientific: 0, business: 3, creative: 0, social: 0, technical: 0, literary: 0 } },
      { text: 'Art, design ou musique', scores: { scientific: 0, business: 0, creative: 3, social: 0, technical: 0, literary: 1 } },
      { text: 'Histoire, langues ou philosophie', scores: { scientific: 0, business: 0, creative: 1, social: 1, technical: 0, literary: 3 } },
    ],
  },
  {
    id: 6,
    category: 'interests',
    question: 'Quel type de vidéo YouTube vous attire ?',
    emoji: '📺',
    options: [
      { text: 'Documentaires scientifiques et tech', scores: { scientific: 3, business: 0, creative: 0, social: 0, technical: 3, literary: 0 } },
      { text: 'Conseils business et success stories', scores: { scientific: 0, business: 3, creative: 0, social: 1, technical: 0, literary: 0 } },
      { text: 'Tutoriels créatifs et inspiration design', scores: { scientific: 0, business: 0, creative: 3, social: 0, technical: 1, literary: 0 } },
      { text: 'Débats, analyses politiques et culturelles', scores: { scientific: 0, business: 1, creative: 0, social: 2, technical: 0, literary: 3 } },
    ],
  },

  // ── Skills ──
  {
    id: 7,
    category: 'skills',
    question: 'Quelle compétence maîtrisez-vous le mieux ?',
    emoji: '🏆',
    options: [
      { text: 'Résoudre des équations et des problèmes logiques', scores: { scientific: 3, business: 0, creative: 0, social: 0, technical: 3, literary: 0 } },
      { text: 'Convaincre et négocier', scores: { scientific: 0, business: 3, creative: 0, social: 2, technical: 0, literary: 1 } },
      { text: 'Imaginer et concevoir des projets visuels', scores: { scientific: 0, business: 0, creative: 3, social: 0, technical: 1, literary: 0 } },
      { text: 'Rédiger et s\'exprimer avec éloquence', scores: { scientific: 0, business: 1, creative: 1, social: 1, technical: 0, literary: 3 } },
    ],
  },
  {
    id: 8,
    category: 'skills',
    question: 'Dans un travail de groupe, quel rôle prenez-vous ?',
    emoji: '👥',
    options: [
      { text: 'L\'expert technique qui analyse les données', scores: { scientific: 3, business: 0, creative: 0, social: 0, technical: 3, literary: 0 } },
      { text: 'Le leader qui organise et motive', scores: { scientific: 0, business: 3, creative: 0, social: 2, technical: 0, literary: 0 } },
      { text: 'Le créatif qui propose des idées originales', scores: { scientific: 0, business: 0, creative: 3, social: 0, technical: 0, literary: 2 } },
      { text: 'Le médiateur qui assure l\'harmonie', scores: { scientific: 0, business: 1, creative: 0, social: 3, technical: 0, literary: 1 } },
    ],
  },
  {
    id: 9,
    category: 'skills',
    question: 'Quelle matière vous réussit le mieux au lycée ?',
    emoji: '📊',
    options: [
      { text: 'Mathématiques et Sciences', scores: { scientific: 3, business: 1, creative: 0, social: 0, technical: 3, literary: 0 } },
      { text: 'Économie et Gestion', scores: { scientific: 0, business: 3, creative: 0, social: 1, technical: 0, literary: 0 } },
      { text: 'Arts plastiques et Éducation artistique', scores: { scientific: 0, business: 0, creative: 3, social: 0, technical: 0, literary: 1 } },
      { text: 'Français, Arabe ou Philosophie', scores: { scientific: 0, business: 0, creative: 1, social: 1, technical: 0, literary: 3 } },
    ],
  },

  // ── Values ──
  {
    id: 10,
    category: 'values',
    question: 'Qu\'est-ce qui vous motive le plus dans une carrière ?',
    emoji: '🔥',
    options: [
      { text: 'Faire des découvertes et innover', scores: { scientific: 3, business: 0, creative: 2, social: 0, technical: 2, literary: 0 } },
      { text: 'Gagner bien sa vie et avoir du prestige', scores: { scientific: 0, business: 3, creative: 0, social: 0, technical: 1, literary: 0 } },
      { text: 'S\'exprimer et laisser une empreinte artistique', scores: { scientific: 0, business: 0, creative: 3, social: 0, technical: 0, literary: 2 } },
      { text: 'Aider les gens et contribuer à la société', scores: { scientific: 0, business: 0, creative: 0, social: 3, technical: 0, literary: 1 } },
    ],
  },
  {
    id: 11,
    category: 'values',
    question: 'Quel environnement de travail préférez-vous ?',
    emoji: '🏢',
    options: [
      { text: 'Un laboratoire ou un bureau de recherche', scores: { scientific: 3, business: 0, creative: 0, social: 0, technical: 2, literary: 0 } },
      { text: 'Un bureau dans une tour d\'affaires', scores: { scientific: 0, business: 3, creative: 0, social: 0, technical: 0, literary: 0 } },
      { text: 'Un atelier ou un studio créatif', scores: { scientific: 0, business: 0, creative: 3, social: 0, technical: 1, literary: 1 } },
      { text: 'Sur le terrain, au contact des gens', scores: { scientific: 0, business: 1, creative: 0, social: 3, technical: 0, literary: 1 } },
    ],
  },
  {
    id: 12,
    category: 'values',
    question: 'Quel impact voulez-vous avoir sur le monde ?',
    emoji: '🌍',
    options: [
      { text: 'Révolutionner la technologie et la science', scores: { scientific: 3, business: 0, creative: 0, social: 0, technical: 3, literary: 0 } },
      { text: 'Créer des emplois et développer l\'économie', scores: { scientific: 0, business: 3, creative: 0, social: 1, technical: 0, literary: 0 } },
      { text: 'Inspirer et toucher les gens par l\'art', scores: { scientific: 0, business: 0, creative: 3, social: 1, technical: 0, literary: 2 } },
      { text: 'Défendre les droits et améliorer la vie des gens', scores: { scientific: 0, business: 0, creative: 0, social: 3, technical: 0, literary: 2 } },
    ],
  },

  // ── Work Style ──
  {
    id: 13,
    category: 'workstyle',
    question: 'Comment préférez-vous apprendre ?',
    emoji: '📝',
    options: [
      { text: 'Par l\'expérimentation et la pratique', scores: { scientific: 2, business: 0, creative: 1, social: 0, technical: 3, literary: 0 } },
      { text: 'Par des cas pratiques et des simulations', scores: { scientific: 0, business: 3, creative: 0, social: 1, technical: 1, literary: 0 } },
      { text: 'Par la création et les projets personnels', scores: { scientific: 0, business: 0, creative: 3, social: 0, technical: 1, literary: 1 } },
      { text: 'Par la lecture et les discussions', scores: { scientific: 1, business: 0, creative: 0, social: 2, technical: 0, literary: 3 } },
    ],
  },
  {
    id: 14,
    category: 'workstyle',
    question: 'Quel outil utilisez-vous le plus ?',
    emoji: '🛠️',
    options: [
      { text: 'Calculatrice, microscope ou logiciel scientifique', scores: { scientific: 3, business: 0, creative: 0, social: 0, technical: 2, literary: 0 } },
      { text: 'Excel, PowerPoint ou outils de gestion', scores: { scientific: 0, business: 3, creative: 0, social: 0, technical: 1, literary: 0 } },
      { text: 'Photoshop, Figma ou crayon de dessin', scores: { scientific: 0, business: 0, creative: 3, social: 0, technical: 1, literary: 0 } },
      { text: 'Cahier, stylo ou traitement de texte', scores: { scientific: 0, business: 0, creative: 1, social: 1, technical: 0, literary: 3 } },
    ],
  },
  {
    id: 15,
    category: 'workstyle',
    question: 'Votre week-end idéal ressemble à :',
    emoji: '🌟',
    options: [
      { text: 'Regarder un documentaire ou bricoler un projet tech', scores: { scientific: 2, business: 0, creative: 0, social: 0, technical: 3, literary: 0 } },
      { text: 'Planifier vos objectifs ou lire sur le business', scores: { scientific: 0, business: 3, creative: 0, social: 0, technical: 0, literary: 1 } },
      { text: 'Dessiner, jouer de la musique ou visiter un musée', scores: { scientific: 0, business: 0, creative: 3, social: 1, technical: 0, literary: 1 } },
      { text: 'Passer du temps avec vos proches ou faire du bénévolat', scores: { scientific: 0, business: 0, creative: 0, social: 3, technical: 0, literary: 0 } },
    ],
  },
];

export function calculateResults(
  answers: Record<number, number>,
): OrientationProfile[] {
  const scores: Record<ProfileType, number> = {
    scientific: 0,
    business: 0,
    creative: 0,
    social: 0,
    technical: 0,
    literary: 0,
  };

  // Sum scores from answers
  for (const [qId, optIndex] of Object.entries(answers)) {
    const question = quizQuestions.find((q) => q.id === Number(qId));
    if (question && question.options[optIndex]) {
      const optionScores = question.options[optIndex].scores;
      for (const [profile, score] of Object.entries(optionScores)) {
        scores[profile as ProfileType] += score;
      }
    }
  }

  // Calculate max possible score
  const maxPossible = quizQuestions.length * 3; // max 3 per question

  // Build results sorted by score
  const results: OrientationProfile[] = Object.entries(scores)
    .map(([type, score]) => ({
      ...profileDefinitions[type as ProfileType],
      matchPercentage: Math.round((score / maxPossible) * 100),
    }))
    .sort((a, b) => (b.matchPercentage ?? 0) - (a.matchPercentage ?? 0));

  return results;
}
