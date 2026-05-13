import { ConcoursModule, Question, Quest, Achievement } from '../types';

export const concoursModules: ConcoursModule[] = [
  {
    id: 'medicine', name: 'Médecine', type: 'medicine', icon: '🏥',
    description: 'Prepare for the most competitive concours in Morocco. Master Biology, Chemistry, Physics and more.',
    subjects: ['Biology', 'Chemistry', 'Physics', 'Mathematics', 'French', 'Logic'],
    difficulty: 'S', successRate: 12, totalQuestions: 120, timeLimit: 180,
    schools: ['FMPR', 'FMPC', 'FMPM', 'FMPF'],
  },
  {
    id: 'engineering', name: 'Écoles d\'Ingénieurs', type: 'engineering', icon: '⚙️',
    description: 'Target EMI, INPT, EHTP, ENSAM and other top engineering schools.',
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science', 'French'],
    difficulty: 'A', successRate: 8, totalQuestions: 100, timeLimit: 150,
    schools: ['EMI', 'INPT', 'EHTP', 'ENSAM', 'ENSA'],
  },
  {
    id: 'business', name: 'Commerce & Gestion', type: 'business', icon: '📊',
    description: 'Prepare for ENCG, ISCAE and business school concours.',
    subjects: ['Mathematics', 'French', 'English', 'Economics', 'Logic', 'General Knowledge'],
    difficulty: 'B', successRate: 18, totalQuestions: 80, timeLimit: 120,
    schools: ['ENCG', 'ISCAE'],
  },
  {
    id: 'public_service', name: 'Fonction Publique', type: 'public_service', icon: '🏛️',
    description: 'Police, Military, ENA and public administration concours.',
    subjects: ['General Knowledge', 'Law', 'French', 'Arabic', 'Physical Tests'],
    difficulty: 'A', successRate: 5, totalQuestions: 60, timeLimit: 90,
    schools: ['Police', 'ARM', 'ENA'],
  },
  {
    id: 'architecture', name: 'Architecture', type: 'architecture', icon: '🏗️',
    description: 'Architecture school entrance with drawing and creativity tests.',
    subjects: ['Mathematics', 'Drawing', 'French', 'General Knowledge', 'Creativity'],
    difficulty: 'B', successRate: 12, totalQuestions: 40, timeLimit: 180,
    schools: ['ENA Arch'],
  },
  {
    id: 'technology', name: 'Technologie & Sciences', type: 'technology', icon: '💻',
    description: 'EST, FST, OFPPT and technical school preparation.',
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'French'],
    difficulty: 'C', successRate: 25, totalQuestions: 60, timeLimit: 90,
    schools: ['EST', 'FST', 'OFPPT'],
  },
];

export const sampleQuestions: Question[] = [
  {
    id: 'q1', concoursId: 'medicine', subject: 'Biology', type: 'mcq',
    question: 'Quelle est la principale fonction des mitochondries dans la cellule ?',
    options: ['Synthèse des protéines', 'Production d\'ATP', 'Stockage du calcium', 'Division cellulaire'],
    correctAnswer: 1, explanation: 'Les mitochondries sont les centrales énergétiques de la cellule, produisant l\'ATP par phosphorylation oxydative.',
    difficulty: 'C', points: 10,
  },
  {
    id: 'q2', concoursId: 'medicine', subject: 'Chemistry', type: 'mcq',
    question: 'Quel est le pH d\'une solution de HCl à 0.01 mol/L ?',
    options: ['1', '2', '3', '4'],
    correctAnswer: 1, explanation: 'pH = -log[H+] = -log(0.01) = -log(10⁻²) = 2',
    difficulty: 'D', points: 10,
  },
  {
    id: 'q3', concoursId: 'medicine', subject: 'Physics', type: 'mcq',
    question: 'Un objet de 2 kg tombe en chute libre. Quelle est sa vitesse après 3 secondes ? (g = 10 m/s²)',
    options: ['10 m/s', '20 m/s', '30 m/s', '40 m/s'],
    correctAnswer: 2, explanation: 'v = g × t = 10 × 3 = 30 m/s. La masse n\'affecte pas la vitesse de chute libre.',
    difficulty: 'D', points: 10,
  },
  {
    id: 'q4', concoursId: 'medicine', subject: 'Biology', type: 'mcq',
    question: 'Combien de chromosomes contient une cellule somatique humaine ?',
    options: ['23', '44', '46', '48'],
    correctAnswer: 2, explanation: 'Les cellules somatiques humaines contiennent 46 chromosomes (23 paires).',
    difficulty: 'E', points: 5,
  },
  {
    id: 'q5', concoursId: 'engineering', subject: 'Mathematics', type: 'mcq',
    question: 'Quelle est la dérivée de f(x) = x³ + 2x² - 5x + 1 ?',
    options: ['3x² + 4x - 5', '3x² + 2x - 5', 'x² + 4x - 5', '3x³ + 4x - 5'],
    correctAnswer: 0, explanation: 'f\'(x) = 3x² + 4x - 5. On applique la règle de dérivation terme par terme.',
    difficulty: 'D', points: 10,
  },
  {
    id: 'q6', concoursId: 'engineering', subject: 'Physics', type: 'mcq',
    question: 'Quelle est l\'unité de la résistance électrique ?',
    options: ['Ampère', 'Volt', 'Ohm', 'Watt'],
    correctAnswer: 2, explanation: 'L\'unité de résistance électrique est l\'Ohm (Ω), définie par R = U/I.',
    difficulty: 'E', points: 5,
  },
  {
    id: 'q7', concoursId: 'business', subject: 'Logic', type: 'mcq',
    question: 'Complétez la suite : 2, 6, 18, 54, ...',
    options: ['108', '162', '148', '216'],
    correctAnswer: 1, explanation: 'Suite géométrique de raison 3 : chaque terme est multiplié par 3. 54 × 3 = 162.',
    difficulty: 'D', points: 10,
  },
  {
    id: 'q8', concoursId: 'medicine', subject: 'Chemistry', type: 'mcq',
    question: 'Quelle est la formule chimique du glucose ?',
    options: ['C₆H₁₂O₆', 'C₆H₁₀O₅', 'C₁₂H₂₂O₁₁', 'CH₂O'],
    correctAnswer: 0, explanation: 'Le glucose a pour formule C₆H₁₂O₆. C\'est un monosaccharide hexose.',
    difficulty: 'D', points: 10,
  },
];

export const dailyQuests: Quest[] = [
  { id: 'dq1', title: 'Morning Scholar', description: 'Complete 1 training session', type: 'daily', xpReward: 50, progress: 0, target: 1, completed: false, icon: '📖' },
  { id: 'dq2', title: 'Quiz Master', description: 'Answer 20 questions correctly', type: 'daily', xpReward: 100, progress: 0, target: 20, completed: false, icon: '✅' },
  { id: 'dq3', title: 'Knowledge Seeker', description: 'Study 3 different subjects', type: 'daily', xpReward: 75, progress: 0, target: 3, completed: false, icon: '🧠' },
  { id: 'dq4', title: 'Speed Runner', description: 'Complete a timed exam under 30 min', type: 'daily', xpReward: 150, progress: 0, target: 1, completed: false, icon: '⚡' },
  { id: 'dq5', title: 'Perfect Score', description: 'Get 100% on any quiz', type: 'daily', xpReward: 200, progress: 0, target: 1, completed: false, icon: '💎' },
];

export const weeklyQuests: Quest[] = [
  { id: 'wq1', title: 'Weekly Warrior', description: 'Complete 10 training sessions this week', type: 'weekly', xpReward: 500, progress: 0, target: 10, completed: false, icon: '⚔️' },
  { id: 'wq2', title: 'Subject Master', description: 'Reach B rank in any subject', type: 'weekly', xpReward: 1000, progress: 0, target: 1, completed: false, icon: '👑' },
  { id: 'wq3', title: 'Streak King', description: 'Maintain a 7-day streak', type: 'weekly', xpReward: 750, progress: 0, target: 7, completed: false, icon: '🔥' },
];

export const achievements: Achievement[] = [
  { id: 'a1', title: 'First Steps', description: 'Complete your first training session', icon: '👣', rarity: 'E', unlocked: true, unlockedDate: '2024-01-15' },
  { id: 'a2', title: 'Rising Star', description: 'Reach Level 5', icon: '⭐', rarity: 'D', unlocked: true, unlockedDate: '2024-01-20' },
  { id: 'a3', title: 'Knowledge Hunter', description: 'Answer 100 questions correctly', icon: '🎯', rarity: 'C', unlocked: true, unlockedDate: '2024-02-01' },
  { id: 'a4', title: 'Rank B Warrior', description: 'Reach B rank in any subject', icon: '🛡️', rarity: 'B', unlocked: false },
  { id: 'a5', title: 'Exam Slayer', description: 'Score above 90% on 5 exams', icon: '⚔️', rarity: 'A', unlocked: false },
  { id: 'a6', title: 'S-Rank Legend', description: 'Achieve S rank overall', icon: '👑', rarity: 'S', unlocked: false },
  { id: 'a7', title: 'Marathon Runner', description: 'Study for 100 hours total', icon: '🏃', rarity: 'A', unlocked: false },
  { id: 'a8', title: 'Perfect Week', description: 'Complete all daily quests for 7 days', icon: '💫', rarity: 'B', unlocked: false },
  { id: 'a9', title: 'Speed Demon', description: 'Finish an exam with 50% time remaining', icon: '⚡', rarity: 'B', unlocked: false },
  { id: 'a10', title: 'The System Chose You', description: 'Login for the first time', icon: '🌟', rarity: 'E', unlocked: true, unlockedDate: '2024-01-10' },
];
