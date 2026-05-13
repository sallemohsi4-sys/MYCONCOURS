// ═══════════════════════════════════════════════
// MyConcours AI — Type Definitions
// ═══════════════════════════════════════════════

export type Rank = 'E' | 'D' | 'C' | 'B' | 'A' | 'S';

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  rank: Rank;
  level: number;
  xp: number;
  xpToNextLevel: number;
  streak: number;
  totalQuests: number;
  completedQuests: number;
  targetConcours: string[];
  joinDate: string;
  stats: StudentStats;
}

export interface StudentStats {
  successProbability: number;
  readinessScore: number;
  stressLevel: number;
  consistency: number;
  averageScore: number;
  totalExams: number;
  totalStudyHours: number;
  subjectMastery: SubjectMastery[];
  weeklyProgress: number[];
}

export interface SubjectMastery {
  subject: string;
  mastery: number; // 0-100
  rank: Rank;
  trend: 'up' | 'down' | 'stable';
}

export interface School {
  id: string;
  name: string;
  shortName: string;
  type: SchoolType;
  city: string;
  region: string;
  description: string;
  admissionRate: number;
  concoursSubjects: string[];
  thresholdScore: number;
  tuition: string;
  duration: string;
  careers: string[];
  salaryRange: string;
  specialties: string[];
  website: string;
  coordinates: { lat: number; lng: number };
  ranking: number;
  aiRecommendation: number; // 0-100
}

export type SchoolType = 
  | 'medicine' 
  | 'engineering' 
  | 'business' 
  | 'public_service' 
  | 'architecture' 
  | 'technology'
  | 'cpge'
  | 'other';

export interface ConcoursModule {
  id: string;
  name: string;
  type: SchoolType;
  icon: string;
  description: string;
  subjects: string[];
  difficulty: Rank;
  successRate: number;
  totalQuestions: number;
  timeLimit: number; // minutes
  schools: string[];
}

export interface Question {
  id: string;
  concoursId: string;
  subject: string;
  type: 'mcq' | 'written' | 'calculation';
  question: string;
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  difficulty: Rank;
  points: number;
}

export interface ExamSession {
  id: string;
  concoursId: string;
  startTime: number;
  timeLimit: number;
  questions: Question[];
  answers: Record<string, string | number>;
  score: number;
  completed: boolean;
  xpEarned: number;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly' | 'challenge';
  xpReward: number;
  progress: number;
  target: number;
  completed: boolean;
  icon: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  rarity: Rank;
  unlocked: boolean;
  unlockedDate?: string;
}

export interface Notification {
  id: string;
  type: 'system' | 'achievement' | 'quest' | 'rank' | 'ai';
  title: string;
  message: string;
  timestamp: number;
  read: boolean;
}
