export interface Module {
  id: string;
  title: string;
  description: string;
  order: number;
  topics: string[];
  estimatedTime: string;
  objectives: string[];
  prerequisites?: string[];
}

export interface ModuleProgress {
  moduleId: string;
  completedLessons: number;
  totalLessons: number;
  masteredConcepts: string[];
  lastAccessed?: Date;
  completed: boolean;
}
