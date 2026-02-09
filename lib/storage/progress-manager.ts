import { UserProgress, UserStats } from '@/types/progress';
import { ModuleProgress } from '@/types/module';
import { QuestionAttempt } from '@/types/question';
import { getItem, setItem, STORAGE_KEYS } from './storage';

export class ProgressManager {
  private static getProgress(): UserProgress {
    const progress = getItem<UserProgress>(STORAGE_KEYS.USER_PROGRESS);

    if (!progress) {
      return this.createDefaultProgress();
    }

    return progress;
  }

  private static createDefaultProgress(): UserProgress {
    return {
      modules: {},
      questionAttempts: [],
      achievements: [],
      stats: {
        totalQuestionsAnswered: 0,
        correctAnswers: 0,
        currentStreak: 0,
        longestStreak: 0,
        startDate: new Date(),
      },
    };
  }

  private static saveProgress(progress: UserProgress): void {
    setItem(STORAGE_KEYS.USER_PROGRESS, progress);
  }

  static getModuleProgress(moduleId: string): ModuleProgress | null {
    const progress = this.getProgress();
    return progress.modules[moduleId] || null;
  }

  static updateModuleProgress(moduleId: string, updates: Partial<ModuleProgress>): void {
    const progress = this.getProgress();

    const currentModule = progress.modules[moduleId] || {
      moduleId,
      completedLessons: 0,
      totalLessons: 0,
      masteredConcepts: [],
      completed: false,
    };

    progress.modules[moduleId] = {
      ...currentModule,
      ...updates,
      lastAccessed: new Date(),
    };

    this.saveProgress(progress);
  }

  static recordQuestionAttempt(attempt: QuestionAttempt): void {
    const progress = this.getProgress();

    progress.questionAttempts.push(attempt);

    // Update stats
    progress.stats.totalQuestionsAnswered++;
    if (attempt.correct) {
      progress.stats.correctAnswers++;
      progress.stats.currentStreak++;
      if (progress.stats.currentStreak > progress.stats.longestStreak) {
        progress.stats.longestStreak = progress.stats.currentStreak;
      }
    } else {
      progress.stats.currentStreak = 0;
    }

    progress.stats.lastActiveDate = new Date();

    this.saveProgress(progress);
  }

  static getStats(): UserStats {
    const progress = this.getProgress();
    return progress.stats;
  }

  static getAllModuleProgress(): Record<string, ModuleProgress> {
    const progress = this.getProgress();
    return progress.modules;
  }

  static getAccuracy(): number {
    const stats = this.getStats();
    if (stats.totalQuestionsAnswered === 0) return 0;
    return (stats.correctAnswers / stats.totalQuestionsAnswered) * 100;
  }

  static resetProgress(): void {
    const progress = this.createDefaultProgress();
    this.saveProgress(progress);
  }
}
