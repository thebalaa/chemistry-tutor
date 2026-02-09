export type QuestionType =
  | 'multiple-choice'
  | 'fill-in-blank'
  | 'matching'
  | 'true-false'
  | 'open-ended';

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  concept: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple-choice';
  question: string;
  options: string[];
  correctAnswer: number; // index of correct option
  explanation: string;
}

export interface FillInBlankQuestion extends BaseQuestion {
  type: 'fill-in-blank';
  question: string;
  blanks: number;
  acceptableAnswers: string[][]; // array of acceptable answers for each blank
  explanation: string;
}

export interface MatchingQuestion extends BaseQuestion {
  type: 'matching';
  question: string;
  pairs: Array<{
    left: string;
    right: string;
  }>;
  explanation: string;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true-false';
  statement: string;
  correctAnswer: boolean;
  explanation: string;
}

export interface OpenEndedQuestion extends BaseQuestion {
  type: 'open-ended';
  question: string;
  rubric: string; // criteria for AI grading
  sampleAnswer: string;
}

export type Question =
  | MultipleChoiceQuestion
  | FillInBlankQuestion
  | MatchingQuestion
  | TrueFalseQuestion
  | OpenEndedQuestion;

export interface QuestionAttempt {
  questionId: string;
  answer: any;
  correct: boolean;
  timestamp: Date;
  aiGrading?: {
    score: number;
    feedback: string;
  };
}
