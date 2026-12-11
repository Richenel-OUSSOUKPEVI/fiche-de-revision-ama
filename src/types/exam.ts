export type AnswerOption = 'A' | 'B' | 'C' | 'D';

export type DifficultyLevel =
  | 'facile'
  | 'intermediaire'
  | 'difficile'
  | 'tres_difficile';

export type ThemeName =
  | 'Mathématiques'
  | 'Algèbre linéaire & géométrie'
  | 'Probabilités & dénombrement'
  | 'Statistiques'
  | 'Algorithmique (pseudo-code)'
  | 'Logique booléenne'
  | 'Énigmes, suites & raisonnement';

export interface Question {
  id: number;
  originalNumber: number;
  theme: ThemeName;
  difficulty: DifficultyLevel;
  statement: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: AnswerOption;
}

export type SimulationMode = 'full_500' | 'quick_100';

export type QuestionOrderMode = 'ordered' | 'shuffled';

export interface UserSettings {
  defaultMode: SimulationMode;
  fixedTimeSeconds: number; // 5 to 60
  adaptiveTiming: boolean;
  questionOrder: QuestionOrderMode;
  quickTestCount: number; // default 100
}

export interface QuestionResponse {
  questionId: number;
  selectedAnswer: AnswerOption | null;
  timeSpentSeconds: number;
  expired: boolean;
}

export interface SimulationSession {
  id: string;
  mode: SimulationMode;
  startedAt: string;
  questionIds: number[];
  currentIndex: number;
  responses: Record<number, QuestionResponse>;
  remainingSecondsForCurrent: number;
  isCompleted: boolean;
}

export interface ThemeBreakdown {
  theme: ThemeName;
  total: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  percentage: number;
}

export interface SimulationResult {
  sessionId: string;
  mode: SimulationMode;
  completedAt: string;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  scoreOutOf100: number;
  successPercentage: number;
  totalTimeSeconds: number;
  averageTimePerQuestion: number;
  appreciation: string;
  themeBreakdown: ThemeBreakdown[];
  questionIds: number[];
  responses: Record<number, QuestionResponse>;
}

export interface PerformanceHistoryEntry {
  sessionId: string;
  mode: SimulationMode;
  completedAt: string;
  totalQuestions: number;
  correctCount: number;
  scoreOutOf100: number;
  totalTimeSeconds: number;
  appreciation: string;
  themeBreakdown: ThemeBreakdown[];
}

export interface CoverageProgress {
  usedQuestionIds: number[];
  completedCycles: number;
  lastUpdatedAt: string;
}

export const DIFFICULTY_DEFAULT_SECONDS: Record<DifficultyLevel, number> = {
  facile: 8,
  intermediaire: 12,
  difficile: 16,
  tres_difficile: 20,
};

export const DIFFICULTY_LABELS: Record<DifficultyLevel, string> = {
  facile: 'Facile',
  intermediaire: 'Intermédiaire',
  difficile: 'Difficile',
  tres_difficile: 'Très difficile',
};

export const ALL_THEMES: ThemeName[] = [
  'Mathématiques',
  'Algèbre linéaire & géométrie',
  'Probabilités & dénombrement',
  'Statistiques',
  'Algorithmique (pseudo-code)',
  'Logique booléenne',
  'Énigmes, suites & raisonnement',
];
