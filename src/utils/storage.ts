import type {
  CoverageProgress,
  PerformanceHistoryEntry,
  SimulationResult,
  SimulationSession,
  UserSettings,
} from '../types/exam';

const KEYS = {
  SETTINGS: 'mlops_exam_settings_v1',
  COVERAGE: 'mlops_exam_coverage_v1',
  HISTORY: 'mlops_exam_history_v1',
  ACTIVE_SESSION: 'mlops_exam_active_session_v1',
  LAST_RESULT: 'mlops_exam_last_result_v1',
} as const;

export const DEFAULT_SETTINGS: UserSettings = {
  defaultMode: 'quick_100',
  fixedTimeSeconds: 12,
  adaptiveTiming: true,
  questionOrder: 'shuffled',
  quickTestCount: 100,
};

export const DEFAULT_COVERAGE: CoverageProgress = {
  usedQuestionIds: [],
  completedCycles: 0,
  lastUpdatedAt: new Date().toISOString(),
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadSettings(): UserSettings {
  const saved = safeRead<Partial<UserSettings>>(KEYS.SETTINGS, {});
  return {
    ...DEFAULT_SETTINGS,
    ...saved,
    fixedTimeSeconds: Math.min(60, Math.max(5, saved.fixedTimeSeconds ?? DEFAULT_SETTINGS.fixedTimeSeconds)),
    quickTestCount: Math.min(500, Math.max(10, saved.quickTestCount ?? DEFAULT_SETTINGS.quickTestCount)),
  };
}

export function saveSettings(settings: UserSettings): void {
  safeWrite(KEYS.SETTINGS, settings);
}

export function loadCoverage(): CoverageProgress {
  const saved = safeRead<Partial<CoverageProgress>>(KEYS.COVERAGE, {});
  return {
    usedQuestionIds: Array.isArray(saved.usedQuestionIds) ? saved.usedQuestionIds : [],
    completedCycles: typeof saved.completedCycles === 'number' ? saved.completedCycles : 0,
    lastUpdatedAt: saved.lastUpdatedAt ?? new Date().toISOString(),
  };
}

export function saveCoverage(coverage: CoverageProgress): void {
  safeWrite(KEYS.COVERAGE, coverage);
}

export function loadHistory(): PerformanceHistoryEntry[] {
  const saved = safeRead<PerformanceHistoryEntry[]>(KEYS.HISTORY, []);
  return Array.isArray(saved) ? saved : [];
}

export function saveHistory(history: PerformanceHistoryEntry[]): void {
  safeWrite(KEYS.HISTORY, history);
}

export function loadActiveSession(): SimulationSession | null {
  return safeRead<SimulationSession | null>(KEYS.ACTIVE_SESSION, null);
}

export function saveActiveSession(session: SimulationSession | null): void {
  if (session === null) {
    try {
      window.localStorage.removeItem(KEYS.ACTIVE_SESSION);
    } catch {
      // Ignore
    }
    return;
  }
  safeWrite(KEYS.ACTIVE_SESSION, session);
}

export function loadLastResult(): SimulationResult | null {
  return safeRead<SimulationResult | null>(KEYS.LAST_RESULT, null);
}

export function saveLastResult(result: SimulationResult | null): void {
  if (result === null) {
    try {
      window.localStorage.removeItem(KEYS.LAST_RESULT);
    } catch {
      // Ignore
    }
    return;
  }
  safeWrite(KEYS.LAST_RESULT, result);
}
