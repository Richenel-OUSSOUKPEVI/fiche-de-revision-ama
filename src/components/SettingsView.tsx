import { ArrowLeft, Clock, RotateCcw, Sliders, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type {
  CoverageProgress,
  QuestionOrderMode,
  SimulationMode,
  UserSettings,
} from '../types/exam';
import { ConfirmDialog } from './ConfirmDialog';

interface SettingsViewProps {
  settings: UserSettings;
  coverage: CoverageProgress;
  historyCount: number;
  onUpdateSettings: (next: UserSettings) => void;
  onResetCoverage: () => void;
  onResetHistory: () => void;
  onBack: () => void;
}

export function SettingsView({
  settings,
  coverage,
  historyCount,
  onUpdateSettings,
  onResetCoverage,
  onResetHistory,
  onBack,
}: SettingsViewProps) {
  const [confirmCoverageOpen, setConfirmCoverageOpen] = useState(false);
  const [confirmHistoryOpen, setConfirmHistoryOpen] = useState(false);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-6 border-b border-slate-200 pb-5">
        <button
          type="button"
          onClick={onBack}
          className="mb-2 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour au tableau de bord
        </button>
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Paramètres et personnalisation
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Configurez le chronomètre, le format des simulations et la gestion du
          cycle de 500 questions.
        </p>
      </div>

      <div className="space-y-6">
        {/* Paramètres du chronomètre */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
          <div className="mb-4 flex items-center gap-2">
            <Clock className="h-5 w-5 text-[#0F2A4A]" />
            <h2 className="text-base font-semibold text-slate-900">
              Paramètres du chronomètre
            </h2>
          </div>

          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-900">
                  Chronométrage adaptatif selon la difficulté
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Attribue automatiquement 8s (facile), 12s (intermédiaire), 16s
                  (difficile) ou 20s (très difficile).
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.adaptiveTiming}
                onChange={(e) =>
                  onUpdateSettings({
                    ...settings,
                    adaptiveTiming: e.target.checked,
                  })
                }
                className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0F2A4A] focus:ring-[#0F2A4A]"
                aria-label="Activer le chronométrage adaptatif"
              />
            </div>

            <div className="border-t border-slate-100 pt-4">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="fixed-time-range"
                  className="text-sm font-medium text-slate-900"
                >
                  Temps fixe par question (si mode adaptatif désactivé)
                </label>
                <span className="font-mono text-sm font-bold text-[#0F2A4A]">
                  {settings.fixedTimeSeconds}s
                </span>
              </div>
              <input
                id="fixed-time-range"
                type="range"
                min={5}
                max={60}
                step={1}
                disabled={settings.adaptiveTiming}
                value={settings.fixedTimeSeconds}
                onChange={(e) =>
                  onUpdateSettings({
                    ...settings,
                    fixedTimeSeconds: Number(e.target.value),
                  })
                }
                className="mt-3 w-full accent-[#0F2A4A] disabled:opacity-45"
              />
              <div className="mt-1 flex justify-between text-xs text-slate-400">
                <span>5s</span>
                <span>30s</span>
                <span>60s</span>
              </div>
            </div>
          </div>
        </section>

        {/* Paramètres généraux de simulation */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
          <div className="mb-4 flex items-center gap-2">
            <Sliders className="h-5 w-5 text-[#0F2A4A]" />
            <h2 className="text-base font-semibold text-slate-900">
              Préférences de simulation
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="default-mode"
                className="block text-sm font-medium text-slate-800"
              >
                Mode de simulation par défaut
              </label>
              <select
                id="default-mode"
                value={settings.defaultMode}
                onChange={(e) =>
                  onUpdateSettings({
                    ...settings,
                    defaultMode: e.target.value as SimulationMode,
                  })
                }
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-[#0F2A4A] focus:outline-none"
              >
                <option value="quick_100">Test rapide – 100 questions</option>
                <option value="full_500">Simulation complète – 500 questions</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="question-order"
                className="block text-sm font-medium text-slate-800"
              >
                Ordre des questions (Test rapide)
              </label>
              <select
                id="question-order"
                value={settings.questionOrder}
                onChange={(e) =>
                  onUpdateSettings({
                    ...settings,
                    questionOrder: e.target.value as QuestionOrderMode,
                  })
                }
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-[#0F2A4A] focus:outline-none"
              >
                <option value="shuffled">Mélangé (recommandé)</option>
                <option value="ordered">Ordre numérique croissant</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="quick-count"
                className="block text-sm font-medium text-slate-800"
              >
                Nombre de questions (Test rapide)
              </label>
              <input
                id="quick-count"
                type="number"
                min={10}
                max={500}
                step={10}
                value={settings.quickTestCount}
                onChange={(e) => {
                  const val = Math.min(
                    500,
                    Math.max(10, Number(e.target.value) || 100),
                  );
                  onUpdateSettings({ ...settings, quickTestCount: val });
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-[#0F2A4A] focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Zone de réinitialisation */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
          <h2 className="text-base font-semibold text-slate-900">
            Progression et données sauvegardées
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Les actions ci-dessous nécessitent une confirmation avant d&apos;effacer
            vos données locales.
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setConfirmCoverageOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4 text-slate-500" />
              Réinitialiser le cycle des 500 questions (
              {coverage.usedQuestionIds.length}/500)
            </button>

            <button
              type="button"
              onClick={() => setConfirmHistoryOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-50"
            >
              <Trash2 className="h-4 w-4" />
              Effacer l&apos;historique ({historyCount})
            </button>
          </div>
        </section>
      </div>

      <ConfirmDialog
        open={confirmCoverageOpen}
        title="Réinitialiser le cycle des 500 questions ?"
        description="Toutes les questions déjà marquées comme parcourues dans le cycle actuel redeviendront disponibles pour les prochains tests rapides."
        confirmLabel="Réinitialiser le cycle"
        onConfirm={() => {
          setConfirmCoverageOpen(false);
          onResetCoverage();
        }}
        onCancel={() => setConfirmCoverageOpen(false)}
      />

      <ConfirmDialog
        open={confirmHistoryOpen}
        title="Effacer tout l'historique des simulations ?"
        description="Cette action supprimera définitivement vos notes passées et vos statistiques cumulées par thème."
        confirmLabel="Effacer l'historique"
        onConfirm={() => {
          setConfirmHistoryOpen(false);
          onResetHistory();
        }}
        onCancel={() => setConfirmHistoryOpen(false)}
      />
    </div>
  );
}
