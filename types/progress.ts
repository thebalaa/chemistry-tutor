import { ModuleProgress } from './module';
import { QuestionAttempt } from './question';

export interface UserProgress {
  modules: Record<string, ModuleProgress>;
  questionAttempts: QuestionAttempt[];
  achievements: Achievement[];
  stats: UserStats;
}

export interface UserStats {
  totalQuestionsAnswered: number;
  correctAnswers: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate?: Date;
  startDate: Date;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlockedAt: Date;
  icon: string;
}
