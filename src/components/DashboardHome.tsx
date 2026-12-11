import {
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock,
  Layers,
  Play,
  RotateCcw,
  Settings,
  TrendingUp,
} from 'lucide-react';
import {
  ALL_THEMES,
  type CoverageProgress,
  type PerformanceHistoryEntry,
  type SimulationMode,
  type SimulationSession,
  type UserSettings,
} from '../types/exam';

interface DashboardHomeProps {
  totalQuestions: number;
  coverage: CoverageProgress;
  history: PerformanceHistoryEntry[];
  activeSession: SimulationSession | null;
  settings: UserSettings;
  onStartSimulation: (mode: SimulationMode) => void;
  onResumeSession: () => void;
  onDiscardSession: () => void;
  onOpenSettings: () => void;
}

export function DashboardHome({
  totalQuestions,
  coverage,
  history,
  activeSession,
  settings,
  onStartSimulation,
  onResumeSession,
  onDiscardSession,
  onOpenSettings,
}: DashboardHomeProps) {
  const simulationsCount = history.length;
  const bestScore =
    simulationsCount > 0
      ? Math.max(...history.map((h) => h.scoreOutOf100))
      : null;
  const latestEntry = simulationsCount > 0 ? history[0] : null;

  const discoveredCount = coverage.usedQuestionIds.length;
  const remainingCount = Math.max(0, totalQuestions - discoveredCount);
  const coveragePct = Math.round((discoveredCount / totalQuestions) * 100);

  // Agrégation des performances par thème sur tout l'historique
  const themePerformance = ALL_THEMES.map((theme) => {
    let total = 0;
    let correct = 0;
    for (const entry of history) {
      const tb = entry.themeBreakdown.find((b) => b.theme === theme);
      if (tb) {
        total += tb.total;
        correct += tb.correct;
      }
    }
    const pct = total > 0 ? Math.round((correct / total) * 100) : null;
    return { theme, total, correct, pct };
  });

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* En-tête de la plateforme */}
      <header className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F2A4A] text-white font-bold text-sm tracking-tight">
              ML
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Certification & Admission Technique
            </span>
          </div>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Plateforme de simulation MLOps
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Entraînement officiel basé sur les {totalQuestions} QCM répartis en 7 thèmes.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenSettings}
          className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-xs transition hover:border-slate-300 hover:bg-slate-50 sm:self-auto"
        >
          <Settings className="h-4 w-4 text-slate-500" />
          Paramètres
        </button>
      </header>

      {/* Bannière de reprise si une simulation est en cours */}
      {activeSession && !activeSession.isCompleted && (
        <div className="mb-8 flex flex-col justify-between gap-4 rounded-xl border border-blue-200 bg-blue-50/70 p-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-blue-950">
              Simulation en cours détectée
            </p>
            <p className="mt-0.5 text-sm text-blue-800">
              {activeSession.mode === 'full_500'
                ? 'Simulation complète – 500 questions'
                : `Test rapide – ${activeSession.questionIds.length} questions`}{' '}
              · Question {activeSession.currentIndex + 1} sur{' '}
              {activeSession.questionIds.length}
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onDiscardSession}
              className="rounded-lg border border-blue-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Abandonner
            </button>
            <button
              type="button"
              onClick={onResumeSession}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F2A4A] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#173B66]"
            >
              <Play className="h-4 w-4" />
              Reprendre
            </button>
          </div>
        </div>
      )}

      {/* Statistiques principales (KPIs) */}
      <section aria-label="Indicateurs de performance" className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Banque officielle
            </span>
            <BookOpen className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">{totalQuestions}</p>
          <p className="mt-0.5 text-xs text-slate-500">questions disponibles</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Simulations
            </span>
            <CheckCircle2 className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">{simulationsCount}</p>
          <p className="mt-0.5 text-xs text-slate-500">épreuves terminées</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Meilleure note
            </span>
            <Award className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {bestScore !== null ? `${bestScore}/100` : '—'}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">record personnel</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Dernière note
            </span>
            <TrendingUp className="h-4 w-4 text-blue-700" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {latestEntry ? `${latestEntry.scoreOutOf100}/100` : '—'}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            {latestEntry ? latestEntry.appreciation : 'aucun test passé'}
          </p>
        </div>
      </section>

      {/* Modes de simulation */}
      <section aria-label="Modes de simulation" className="mb-8 grid gap-5 md:grid-cols-2">
        {/* Mode B : Test rapide 100 questions */}
        <div className="flex flex-col justify-between rounded-xl border-2 border-[#0F2A4A] bg-white p-6 shadow-xs">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-[#0F2A4A]">
                Recommandé · Cycle progressif
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                <Clock className="h-3.5 w-3.5" />
                {settings.adaptiveTiming
                  ? 'Chrono adaptatif (8–20s)'
                  : `Chrono fixe (${settings.fixedTimeSeconds}s)`}
              </span>
            </div>
            <h2 className="mt-3 text-xl font-bold text-slate-900">
              Test rapide – {settings.quickTestCount} questions
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Épreuve équilibrée et proportionnelle sur les 7 thèmes, sans
              répétition des questions déjà vues dans le cycle en cours. Cinq
              simulations de 100 questions couvrent l&apos;intégralité des 500 QCM.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
            <span className="text-xs text-slate-500">
              {remainingCount > 0
                ? `${remainingCount} questions restantes dans ce cycle`
                : 'Cycle complet (réinitialisation auto au lancement)'}
            </span>
            <button
              type="button"
              onClick={() => onStartSimulation('quick_100')}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#0F2A4A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#173B66]"
            >
              <Play className="h-4 w-4" />
              Lancer
            </button>
          </div>
        </div>

        {/* Mode A : Simulation complète 500 questions */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                Examen intégral
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                <Layers className="h-3.5 w-3.5" />
                Ordre 1 à 500
              </span>
            </div>
            <h2 className="mt-3 text-xl font-bold text-slate-900">
              Simulation complète – 500 questions
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Parcourez les 500 questions dans leur ordre exact de numérotation,
              une question à la fois, dans les conditions réelles d&apos;un
              concours d&apos;admission.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
            <span className="text-xs text-slate-500">
              Correction révélée uniquement à la fin
            </span>
            <button
              type="button"
              onClick={() => onStartSimulation('full_500')}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              <Play className="h-4 w-4" />
              Lancer
            </button>
          </div>
        </div>
      </section>

      {/* Progression globale dans les 500 questions */}
      <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Progression globale dans les 500 questions (Mode Test rapide)
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">
              {discoveredCount} parcourues · {remainingCount} restant à découvrir ·{' '}
              {coverage.completedCycles} cycle{coverage.completedCycles > 1 ? 's' : ''}{' '}
              terminé{coverage.completedCycles > 1 ? 's' : ''}
            </p>
          </div>
          <span className="text-lg font-bold text-[#0F2A4A]">{coveragePct}%</span>
        </div>

        <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-[#0F2A4A] transition-all duration-300"
            style={{ width: `${coveragePct}%` }}
          />
        </div>
      </section>

      {/* Statistiques par thème + Historique */}
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Graphique des performances par thème */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs lg:col-span-3">
          <div className="mb-5 flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-[#0F2A4A]" />
            <h2 className="text-base font-semibold text-slate-900">
              Performances par thème
            </h2>
          </div>

          <div className="space-y-4">
            {themePerformance.map((item) => (
              <div key={item.theme}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">{item.theme}</span>
                  <span className="font-semibold text-slate-900">
                    {item.pct !== null
                      ? `${item.pct}% (${item.correct}/${item.total})`
                      : 'Aucune donnée'}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      item.pct === null
                        ? 'bg-slate-200'
                        : item.pct >= 70
                          ? 'bg-emerald-600'
                          : item.pct >= 50
                            ? 'bg-amber-500'
                            : 'bg-red-500'
                    }`}
                    style={{ width: `${item.pct ?? 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Historique des simulations */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <RotateCcw className="h-5 w-5 text-[#0F2A4A]" />
              <h2 className="text-base font-semibold text-slate-900">
                Historique récent
              </h2>
            </div>
            <span className="text-xs text-slate-500">
              {history.length} au total
            </span>
          </div>

          {history.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">
              Terminez une première simulation pour consulter votre historique et
              suivre votre progression.
            </p>
          ) : (
            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {history.slice(0, 10).map((entry) => (
                <div
                  key={entry.sessionId}
                  className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/70 px-3.5 py-2.5"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-800">
                      {entry.mode === 'full_500'
                        ? 'Examen 500 QCM'
                        : `Test rapide (${entry.totalQuestions})`}
                    </p>
                    <p className="text-xs text-slate-500">
                      {new Date(entry.completedAt).toLocaleDateString('fr-FR', {
                        day: '2-digit',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}{' '}
                      · {formatDuration(entry.totalTimeSeconds)}
                    </p>
                  </div>
                  <div className="text-right">
                    <span
                      className={`inline-block rounded-md px-2 py-0.5 text-sm font-bold ${
                        entry.scoreOutOf100 >= 70
                          ? 'bg-emerald-50 text-emerald-700'
                          : entry.scoreOutOf100 >= 50
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-red-50 text-red-700'
                      }`}
                    >
                      {entry.scoreOutOf100}/100
                    </span>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {entry.appreciation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
