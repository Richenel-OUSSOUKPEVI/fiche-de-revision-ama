import {
  ALL_THEMES,
  DIFFICULTY_DEFAULT_SECONDS,
  type CoverageProgress,
  type Question,
  type QuestionResponse,
  type SimulationMode,
  type SimulationResult,
  type SimulationSession,
  type ThemeBreakdown,
  type ThemeName,
  type UserSettings,
} from '../types/exam';

export function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getQuestionDurationSeconds(
  question: Question,
  settings: UserSettings,
): number {
  if (settings.adaptiveTiming) {
    return DIFFICULTY_DEFAULT_SECONDS[question.difficulty];
  }
  return Math.min(60, Math.max(5, Math.round(settings.fixedTimeSeconds)));
}

export function getAppreciation(scoreOutOf100: number): string {
  if (scoreOutOf100 >= 90) return 'Excellent';
  if (scoreOutOf100 >= 80) return 'Très bien';
  if (scoreOutOf100 >= 70) return 'Bien';
  if (scoreOutOf100 >= 60) return 'Assez bien';
  if (scoreOutOf100 >= 50) return 'Moyen';
  return 'Insuffisant';
}

/**
 * Sélectionne N questions (par défaut 100) de manière équilibrée et proportionnelle
 * aux 7 thèmes, sans jamais répéter une question déjà utilisée dans le cycle en cours.
 * Réinitialise automatiquement le cycle lorsque toutes les 500 questions ont été parcourues.
 */
export function selectQuickSimulationQuestions(
  allQuestions: Question[],
  coverage: CoverageProgress,
  targetCount = 100,
  shouldShuffle = true,
): { selectedQuestions: Question[]; nextCoverage: CoverageProgress } {
  const totalAvailable = allQuestions.length;
  const count = Math.min(targetCount, totalAvailable);

  let usedSet = new Set(coverage.usedQuestionIds);
  let completedCycles = coverage.completedCycles;

  // Si toutes les questions ont déjà été utilisées, réinitialiser le cycle automatiquement
  if (usedSet.size >= totalAvailable) {
    usedSet = new Set();
    completedCycles += 1;
  }

  const pickFromPool = (pool: Question[], needed: number): Question[] => {
    const byTheme = new Map<ThemeName, Question[]>();
    for (const theme of ALL_THEMES) {
      byTheme.set(theme, []);
    }
    for (const q of pool) {
      byTheme.get(q.theme)?.push(q);
    }

    // Mélanger chaque thème avant tirage
    for (const theme of ALL_THEMES) {
      byTheme.set(theme, shuffleArray(byTheme.get(theme) ?? []));
    }

    // Calcul des quotas proportionnels au nombre total de questions de chaque thème dans la banque
    const totalPerTheme = new Map<ThemeName, number>();
    for (const theme of ALL_THEMES) {
      totalPerTheme.set(
        theme,
        allQuestions.filter((q) => q.theme === theme).length,
      );
    }

    const quotas = new Map<ThemeName, number>();
    const remainders: { theme: ThemeName; rem: number }[] = [];
    let allocated = 0;

    for (const theme of ALL_THEMES) {
      const availableInTheme = byTheme.get(theme)?.length ?? 0;
      const exact = (needed * (totalPerTheme.get(theme) ?? 0)) / totalAvailable;
      const base = Math.min(availableInTheme, Math.floor(exact));
      quotas.set(theme, base);
      allocated += base;
      remainders.push({ theme, rem: exact - Math.floor(exact) });
    }

    // Distribuer le reste selon la méthode des plus forts restes (Hamilton)
    remainders.sort((a, b) => b.rem - a.rem);
    let remainingToAllocate = needed - allocated;

    for (const item of remainders) {
      if (remainingToAllocate <= 0) break;
      const availableInTheme = byTheme.get(item.theme)?.length ?? 0;
      const current = quotas.get(item.theme) ?? 0;
      if (current < availableInTheme) {
        quotas.set(item.theme, current + 1);
        remainingToAllocate -= 1;
      }
    }

    // Si certains thèmes n'avaient plus assez de questions non utilisées, compléter avec les autres thèmes
    if (remainingToAllocate > 0) {
      for (const theme of ALL_THEMES) {
        if (remainingToAllocate <= 0) break;
        const availableInTheme = byTheme.get(theme)?.length ?? 0;
        const current = quotas.get(theme) ?? 0;
        const extra = Math.min(availableInTheme - current, remainingToAllocate);
        if (extra > 0) {
          quotas.set(theme, current + extra);
          remainingToAllocate -= extra;
        }
      }
    }

    const chosen: Question[] = [];
    for (const theme of ALL_THEMES) {
      const qCount = quotas.get(theme) ?? 0;
      const themePool = byTheme.get(theme) ?? [];
      chosen.push(...themePool.slice(0, qCount));
    }

    return chosen;
  };

  let unusedPool = allQuestions.filter((q) => !usedSet.has(q.id));
  let selected: Question[] = [];

  if (unusedPool.length >= count) {
    selected = pickFromPool(unusedPool, count);
    for (const q of selected) {
      usedSet.add(q.id);
    }
  } else {
    // Cas où le nombre demandé dépasse le reste du cycle (ex. réglage personnalisé)
    selected = [...unusedPool];
    const selectedIds = new Set(selected.map((q) => q.id));
    usedSet = new Set();
    completedCycles += 1;

    const remainingNeeded = count - selected.length;
    const freshPool = allQuestions.filter((q) => !selectedIds.has(q.id));
    const extra = pickFromPool(freshPool, remainingNeeded);
    selected.push(...extra);
    for (const q of extra) {
      usedSet.add(q.id);
    }
  }

  // Si on vient d'atteindre les 500 questions, on peut laisser usedSet à 500 pour l'affichage
  // (il se réinitialisera automatiquement au prochain lancement, ou on affiche 500/500).
  const orderedSelection = shouldShuffle
    ? shuffleArray(selected)
    : [...selected].sort((a, b) => a.originalNumber - b.originalNumber);

  const nextCoverage: CoverageProgress = {
    usedQuestionIds: Array.from(usedSet),
    completedCycles,
    lastUpdatedAt: new Date().toISOString(),
  };

  return { selectedQuestions: orderedSelection, nextCoverage };
}

export function createSimulationSession(
  mode: SimulationMode,
  allQuestions: Question[],
  questionsById: Record<number, Question>,
  coverage: CoverageProgress,
  settings: UserSettings,
): { session: SimulationSession; nextCoverage: CoverageProgress } {
  let selectedQuestions: Question[];
  let nextCoverage = coverage;

  if (mode === 'full_500') {
    // Mode A : Les 500 questions dans leur ordre de numérotation
    selectedQuestions = [...allQuestions].sort(
      (a, b) => a.originalNumber - b.originalNumber,
    );
  } else {
    const res = selectQuickSimulationQuestions(
      allQuestions,
      coverage,
      settings.quickTestCount || 100,
      settings.questionOrder === 'shuffled',
    );
    selectedQuestions = res.selectedQuestions;
    nextCoverage = res.nextCoverage;
  }

  const questionIds = selectedQuestions.map((q) => q.id);
  const responses: Record<number, QuestionResponse> = {};
  for (const id of questionIds) {
    responses[id] = {
      questionId: id,
      selectedAnswer: null,
      timeSpentSeconds: 0,
      expired: false,
    };
  }

  const firstQuestion = questionsById[questionIds[0]];
  const initialTimer = firstQuestion
    ? getQuestionDurationSeconds(firstQuestion, settings)
    : 12;

  const session: SimulationSession = {
    id: `sim-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    mode,
    startedAt: new Date().toISOString(),
    questionIds,
    currentIndex: 0,
    responses,
    remainingSecondsForCurrent: initialTimer,
    isCompleted: false,
  };

  return { session, nextCoverage };
}

export function calculateSimulationResult(
  session: SimulationSession,
  questionsById: Record<number, Question>,
): SimulationResult {
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;
  let totalTimeSeconds = 0;

  const themeStats = new Map<
    ThemeName,
    { total: number; correct: number; incorrect: number; unanswered: number }
  >();
  for (const theme of ALL_THEMES) {
    themeStats.set(theme, { total: 0, correct: 0, incorrect: 0, unanswered: 0 });
  }

  for (const qId of session.questionIds) {
    const question = questionsById[qId];
    const response = session.responses[qId];
    if (!question) continue;

    const bucket = themeStats.get(question.theme)!;
    bucket.total += 1;
    totalTimeSeconds += response?.timeSpentSeconds ?? 0;

    if (!response || response.selectedAnswer === null) {
      unansweredCount += 1;
      bucket.unanswered += 1;
    } else if (response.selectedAnswer === question.correctAnswer) {
      correctCount += 1;
      bucket.correct += 1;
    } else {
      incorrectCount += 1;
      bucket.incorrect += 1;
    }
  }

  const totalQuestions = session.questionIds.length;
  const rawScore = totalQuestions > 0 ? (correctCount / totalQuestions) * 100 : 0;
  const scoreOutOf100 = Math.round(rawScore * 100) / 100;
  const averageTimePerQuestion =
    totalQuestions > 0 ? Math.round((totalTimeSeconds / totalQuestions) * 10) / 10 : 0;

  const themeBreakdown: ThemeBreakdown[] = ALL_THEMES.map((theme) => {
    const s = themeStats.get(theme)!;
    return {
      theme,
      total: s.total,
      correct: s.correct,
      incorrect: s.incorrect,
      unanswered: s.unanswered,
      percentage: s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0,
    };
  }).filter((b) => b.total > 0);

  return {
    sessionId: session.id,
    mode: session.mode,
    completedAt: new Date().toISOString(),
    totalQuestions,
    correctCount,
    incorrectCount,
    unansweredCount,
    scoreOutOf100,
    successPercentage: scoreOutOf100,
    totalTimeSeconds,
    averageTimePerQuestion,
    appreciation: getAppreciation(scoreOutOf100),
    themeBreakdown,
    questionIds: session.questionIds,
    responses: session.responses,
  };
}
