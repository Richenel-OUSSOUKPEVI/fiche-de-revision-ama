import { useCallback, useEffect, useState } from 'react';
import { DashboardHome } from './components/DashboardHome';
import { ExamInterface } from './components/ExamInterface';
import { ResultsView } from './components/ResultsView';
import { SettingsView } from './components/SettingsView';
import { QUESTIONS, QUESTIONS_BY_ID } from './data/questions';
import type {
  CoverageProgress,
  PerformanceHistoryEntry,
  SimulationMode,
  SimulationResult,
  SimulationSession,
  UserSettings,
} from './types/exam';
import {
  calculateSimulationResult,
  createSimulationSession,
} from './utils/simulationEngine';
import {
  DEFAULT_COVERAGE,
  loadActiveSession,
  loadCoverage,
  loadHistory,
  loadLastResult,
  loadSettings,
  saveActiveSession,
  saveCoverage,
  saveHistory,
  saveLastResult,
  saveSettings,
} from './utils/storage';

type AppView = 'home' | 'exam' | 'results' | 'settings';

export function App() {
  const [settings, setSettings] = useState<UserSettings>(() => loadSettings());
  const [coverage, setCoverage] = useState<CoverageProgress>(() =>
    loadCoverage(),
  );
  const [history, setHistory] = useState<PerformanceHistoryEntry[]>(() =>
    loadHistory(),
  );
  const [activeSession, setActiveSession] = useState<SimulationSession | null>(
    () => loadActiveSession(),
  );
  const [lastResult, setLastResult] = useState<SimulationResult | null>(() =>
    loadLastResult(),
  );

  const [view, setView] = useState<AppView>(() => {
    const savedSession = loadActiveSession();
    if (savedSession && !savedSession.isCompleted) return 'exam';
    return 'home';
  });

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    saveCoverage(coverage);
  }, [coverage]);

  useEffect(() => {
    saveHistory(history);
  }, [history]);

  useEffect(() => {
    saveActiveSession(activeSession);
  }, [activeSession]);

  useEffect(() => {
    saveLastResult(lastResult);
  }, [lastResult]);

  const handleStartSimulation = useCallback(
    (mode: SimulationMode) => {
      const { session, nextCoverage } = createSimulationSession(
        mode,
        QUESTIONS,
        QUESTIONS_BY_ID,
        coverage,
        settings,
      );
      setCoverage(nextCoverage);
      setActiveSession(session);
      setView('exam');
    },
    [coverage, settings],
  );

  const handleUpdateSession = useCallback((next: SimulationSession) => {
    setActiveSession(next);
  }, []);

  const handleFinishExam = useCallback((finalSession: SimulationSession) => {
    const result = calculateSimulationResult(finalSession, QUESTIONS_BY_ID);
    const historyEntry: PerformanceHistoryEntry = {
      sessionId: result.sessionId,
      mode: result.mode,
      completedAt: result.completedAt,
      totalQuestions: result.totalQuestions,
      correctCount: result.correctCount,
      scoreOutOf100: result.scoreOutOf100,
      totalTimeSeconds: result.totalTimeSeconds,
      appreciation: result.appreciation,
      themeBreakdown: result.themeBreakdown,
    };

    setLastResult(result);
    setHistory((prev) => [historyEntry, ...prev]);
    setActiveSession(null);
    setView('results');
  }, []);

  const handleDiscardSession = useCallback(() => {
    setActiveSession(null);
    setView('home');
  }, []);

  const handleResetCoverage = useCallback(() => {
    setCoverage({
      ...DEFAULT_COVERAGE,
      lastUpdatedAt: new Date().toISOString(),
    });
  }, []);

  const handleResetHistory = useCallback(() => {
    setHistory([]);
    setLastResult(null);
  }, []);

  if (view === 'exam' && activeSession) {
    return (
      <ExamInterface
        session={activeSession}
        questionsById={QUESTIONS_BY_ID}
        settings={settings}
        onUpdateSession={handleUpdateSession}
        onFinishExam={handleFinishExam}
      />
    );
  }

  if (view === 'results' && lastResult) {
    return (
      <ResultsView
        result={lastResult}
        questionsById={QUESTIONS_BY_ID}
        onRestart={handleStartSimulation}
        onBackHome={() => setView('home')}
      />
    );
  }

  if (view === 'settings') {
    return (
      <SettingsView
        settings={settings}
        coverage={coverage}
        historyCount={history.length}
        onUpdateSettings={setSettings}
        onResetCoverage={handleResetCoverage}
        onResetHistory={handleResetHistory}
        onBack={() => setView('home')}
      />
    );
  }

  return (
    <DashboardHome
      totalQuestions={QUESTIONS.length}
      coverage={coverage}
      history={history}
      activeSession={activeSession}
      settings={settings}
      onStartSimulation={handleStartSimulation}
      onResumeSession={() => setView('exam')}
      onDiscardSession={handleDiscardSession}
      onOpenSettings={() => setView('settings')}
    />
  );
}

export default App;
