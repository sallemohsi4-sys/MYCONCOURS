import { create } from 'zustand';
import { UserProfile, Notification } from '../types';

interface UserState {
  user: UserProfile;
  notifications: Notification[];
  bootComplete: boolean;
  setBootComplete: (v: boolean) => void;
  addXP: (amount: number) => void;
  addNotification: (n: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  dismissNotification: (id: string) => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: {
    id: 'u1',
    name: 'Ahmed',
    avatar: '',
    rank: 'C',
    level: 12,
    xp: 2450,
    xpToNextLevel: 3000,
    streak: 7,
    totalQuests: 45,
    completedQuests: 32,
    targetConcours: ['medicine', 'engineering'],
    joinDate: '2024-01-10',
    stats: {
      successProbability: 72,
      readinessScore: 68,
      stressLevel: 35,
      consistency: 85,
      averageScore: 74,
      totalExams: 28,
      totalStudyHours: 156,
      subjectMastery: [
        { subject: 'Biology', mastery: 82, rank: 'B', trend: 'up' },
        { subject: 'Chemistry', mastery: 65, rank: 'C', trend: 'up' },
        { subject: 'Physics', mastery: 58, rank: 'C', trend: 'stable' },
        { subject: 'Mathematics', mastery: 71, rank: 'B', trend: 'up' },
        { subject: 'French', mastery: 88, rank: 'B', trend: 'stable' },
        { subject: 'Logic', mastery: 45, rank: 'D', trend: 'down' },
      ],
      weeklyProgress: [65, 70, 68, 75, 72, 78, 82],
    },
  },
  notifications: [],
  bootComplete: false,
  setBootComplete: (v) => set({ bootComplete: v }),
  addXP: (amount) =>
    set((state) => {
      const newXP = state.user.xp + amount;
      const levelUp = newXP >= state.user.xpToNextLevel;
      return {
        user: {
          ...state.user,
          xp: levelUp ? newXP - state.user.xpToNextLevel : newXP,
          level: levelUp ? state.user.level + 1 : state.user.level,
        },
      };
    }),
  addNotification: (n) =>
    set((state) => ({
      notifications: [
        { ...n, id: `n-${Date.now()}`, timestamp: Date.now(), read: false },
        ...state.notifications,
      ],
    })),
  dismissNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),
}));
