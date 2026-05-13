import { Rank } from '../types';

export const rankThresholds: Record<Rank, number> = {
  E: 0, D: 30, C: 50, B: 70, A: 85, S: 95,
};

export const rankColors: Record<Rank, string> = {
  E: '#94a3b8', D: '#22c55e', C: '#3b82f6', B: '#8b5cf6', A: '#f7941d', S: '#ef4444',
};

export const levelXPTable = (level: number): number => {
  return Math.floor(1000 * Math.pow(1.15, level - 1));
};

export const getMasteryRank = (mastery: number): Rank => {
  if (mastery >= 95) return 'S';
  if (mastery >= 85) return 'A';
  if (mastery >= 70) return 'B';
  if (mastery >= 50) return 'C';
  if (mastery >= 30) return 'D';
  return 'E';
};

export const calculateSuccessProbability = (
  averageScore: number,
  consistency: number,
  stressLevel: number,
  readiness: number
): number => {
  const score = averageScore * 0.4 + consistency * 0.25 + (100 - stressLevel) * 0.15 + readiness * 0.2;
  return Math.min(99, Math.max(1, Math.round(score)));
};

export const getXPForAnswer = (correct: boolean, difficulty: Rank): number => {
  const base: Record<Rank, number> = { E: 5, D: 10, C: 20, B: 35, A: 50, S: 100 };
  return correct ? base[difficulty] : Math.floor(base[difficulty] * 0.1);
};
