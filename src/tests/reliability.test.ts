import { describe, expect, it } from 'vitest';
import { OFFICIAL_ANSWER_KEY } from '../data/answerKey';
import { QUESTIONS, QUESTIONS_BY_ID } from '../data/questions';
import {
  ALL_THEMES,
  DIFFICULTY_DEFAULT_SECONDS,
  type CoverageProgress,
  type UserSettings,
} from '../types/exam';
import {
  calculateSimulationResult,
  createSimulationSession,
  getAppreciation,
  getQuestionDurationSeconds,
  selectQuickSimulationQuestions,
} from '../utils/simulationEngine';

const BASE_SETTINGS: UserSettings = {
  defaultMode: 'quick_100',
  fixedTimeSeconds: 15,
  adaptiveTiming: true,
  questionOrder: 'shuffled',
  quickTestCount: 100,
};

describe('Fiabilité de la banque des 500 QCM et du moteur de simulation', () => {
  it('1. Contient exactement 500 questions numérotées de 1 à 500 sans doublon', () => {
    expect(QUESTIONS).toHaveLength(500);
    const ids = new Set(QUESTIONS.map((q) => q.originalNumber));
    expect(ids.size).toBe(500);
    for (let i = 1; i <= 500; i++) {
      expect(ids.has(i)).toBe(true);
    }
  });

  it('2. Respecte exactement la répartition des 7 thèmes', () => {
    const counts = Object.fromEntries(ALL_THEMES.map((t) => [t, 0]));
    for (const q of QUESTIONS) {
      counts[q.theme] += 1;
    }
    expect(counts['Mathématiques']).toBe(120);
    expect(counts['Algèbre linéaire & géométrie']).toBe(50);
    expect(counts['Probabilités & dénombrement']).toBe(70);
    expect(counts['Statistiques']).toBe(60);
    expect(counts['Algorithmique (pseudo-code)']).toBe(80);
    expect(counts['Logique booléenne']).toBe(45);
    expect(counts['Énigmes, suites & raisonnement']).toBe(75);
  });

  it('3 & 4. Chaque question possède 4 propositions non vides et une bonne réponse du corrigé officiel', () => {
    for (const q of QUESTIONS) {
      expect(q.statement.trim().length).toBeGreaterThan(0);
      expect(q.options.A.trim().length).toBeGreaterThan(0);
      expect(q.options.B.trim().length).toBeGreaterThan(0);
      expect(q.options.C.trim().length).toBeGreaterThan(0);
      expect(q.options.D.trim().length).toBeGreaterThan(0);
      expect(['A', 'B', 'C', 'D']).toContain(q.correctAnswer);
      expect(q.correctAnswer).toBe(OFFICIAL_ANSWER_KEY[q.originalNumber]);
    }
  });

  it('5. Mode A (500 questions) préserve l’ordre 1..500 sans doublon', () => {
    const coverage: CoverageProgress = {
      usedQuestionIds: [],
      completedCycles: 0,
      lastUpdatedAt: new Date().toISOString(),
    };
    const { session } = createSimulationSession(
      'full_500',
      QUESTIONS,
      QUESTIONS_BY_ID,
      coverage,
      BASE_SETTINGS,
    );
    expect(session.questionIds).toHaveLength(500);
    expect(new Set(session.questionIds).size).toBe(500);
    expect(session.questionIds[0]).toBe(1);
    expect(session.questionIds[499]).toBe(500);
  });

  it('6. Cinq simulations successives de 100 questions couvrent les 500 questions sans répétition et réinitialisent au 6e', () => {
    let coverage: CoverageProgress = {
      usedQuestionIds: [],
      completedCycles: 0,
      lastUpdatedAt: new Date().toISOString(),
    };
    const seenAcross5 = new Set<number>();

    for (let run = 0; run < 5; run++) {
      const { selectedQuestions, nextCoverage } = selectQuickSimulationQuestions(
        QUESTIONS,
        coverage,
        100,
        true,
      );
      expect(selectedQuestions).toHaveLength(100);
      expect(new Set(selectedQuestions.map((q) => q.id)).size).toBe(100);

      // Vérifier la représentation proportionnelle des 7 thèmes
      const themeCounts = Object.fromEntries(ALL_THEMES.map((t) => [t, 0]));
      for (const q of selectedQuestions) {
        expect(seenAcross5.has(q.id)).toBe(false);
        seenAcross5.add(q.id);
        themeCounts[q.theme] += 1;
      }
      expect(themeCounts['Mathématiques']).toBe(24);
      expect(themeCounts['Algèbre linéaire & géométrie']).toBe(10);
      expect(themeCounts['Probabilités & dénombrement']).toBe(14);
      expect(themeCounts['Statistiques']).toBe(12);
      expect(themeCounts['Algorithmique (pseudo-code)']).toBe(16);
      expect(themeCounts['Logique booléenne']).toBe(9);
      expect(themeCounts['Énigmes, suites & raisonnement']).toBe(15);

      coverage = nextCoverage;
    }

    expect(seenAcross5.size).toBe(500);
    expect(coverage.usedQuestionIds).toHaveLength(500);

    // 6e simulation : réinitialisation automatique du cycle
    const { selectedQuestions: run6, nextCoverage: cov6 } =
      selectQuickSimulationQuestions(QUESTIONS, coverage, 100, true);
    expect(run6).toHaveLength(100);
    expect(cov6.completedCycles).toBe(1);
    expect(cov6.usedQuestionIds).toHaveLength(100);
  });

  it('7. Chronomètre adaptatif (8/12/16/20s) et mode fixe borné [5..60s]', () => {
    for (const diff of ['facile', 'intermediaire', 'difficile', 'tres_difficile'] as const) {
      const q = QUESTIONS.find((item) => item.difficulty === diff)!;
      expect(getQuestionDurationSeconds(q, BASE_SETTINGS)).toBe(
        DIFFICULTY_DEFAULT_SECONDS[diff],
      );
    }

    const fixedSettings: UserSettings = {
      ...BASE_SETTINGS,
      adaptiveTiming: false,
      fixedTimeSeconds: 25,
    };
    expect(getQuestionDurationSeconds(QUESTIONS[0], fixedSettings)).toBe(25);
  });

  it('8 & 9. Calcul exact de la note sur 100, non répondues = incorrectes, et appréciations', () => {
    const coverage: CoverageProgress = {
      usedQuestionIds: [],
      completedCycles: 0,
      lastUpdatedAt: new Date().toISOString(),
    };
    const { session } = createSimulationSession(
      'quick_100',
      QUESTIONS,
      QUESTIONS_BY_ID,
      coverage,
      BASE_SETTINGS,
    );

    // 75 bonnes, 15 mauvaises, 10 non répondues
    session.questionIds.forEach((id, idx) => {
      const correct = QUESTIONS_BY_ID[id].correctAnswer;
      const wrong = correct === 'A' ? 'B' : 'A';
      if (idx < 75) {
        session.responses[id].selectedAnswer = correct;
      } else if (idx < 90) {
        session.responses[id].selectedAnswer = wrong;
      } else {
        session.responses[id].selectedAnswer = null;
        session.responses[id].expired = true;
      }
      session.responses[id].timeSpentSeconds = 5;
    });

    const result = calculateSimulationResult(session, QUESTIONS_BY_ID);
    expect(result.correctCount).toBe(75);
    expect(result.incorrectCount).toBe(15);
    expect(result.unansweredCount).toBe(10);
    expect(result.scoreOutOf100).toBe(75);
    expect(result.appreciation).toBe('Bien');
    expect(result.totalTimeSeconds).toBe(500);
    expect(result.averageTimePerQuestion).toBe(5);

    expect(getAppreciation(90)).toBe('Excellent');
    expect(getAppreciation(85)).toBe('Très bien');
    expect(getAppreciation(70)).toBe('Bien');
    expect(getAppreciation(65)).toBe('Assez bien');
    expect(getAppreciation(50)).toBe('Moyen');
    expect(getAppreciation(49)).toBe('Insuffisant');
  });
});
