export interface Challenge {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  notes?: string;
  motivation?: string;
  createdAt: string;
  userId: string;
}

export interface DailyProgress {
  id: string;
  challengeId: string;
  day: number;
  completed: boolean;
  rating?: number; // 1-5 scale
  notes?: string;
  completedAt?: string;
}

export interface User {
  id: string;
  email: string;
  displayName?: string;
  createdAt: string;
}

export interface ChallengeStats {
  totalDays: number;
  completedDays: number;
  currentStreak: number;
  longestStreak: number;
  averageRating: number;
  completionRate: number;
}

export interface MotivationalQuote {
  text: string;
  author: string;
  category: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  requirement: {
    type: 'streak' | 'completion' | 'rating';
    value: number;
  };
}