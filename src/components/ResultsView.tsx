import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MinusCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import type {
  Question,
  SimulationMode,
  SimulationResult,
} from '../types/exam';
import { MathText } from './MathText';

interface ResultsViewProps {
  result: SimulationResult;
  questionsById: Record<number, Question>;
  onRestart: (mode: SimulationMode) => void;
  onBackHome: () => void;
}

type CorrectionFilter = 'all' | 'correct' | 'incorrect' | 'unanswered';

export function ResultsView({
  result,
  questionsById,
  onRestart,
  onBackHome,
}: ResultsViewProps) {
  const [filter, setFilter] = useState<CorrectionFilter>('all');

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return mins > 0 ? `${mins}m ${rem}s` : `${rem}s`;
  };

  const filteredItems = result.questionIds
    .map((id) => {
      const q = questionsById[id];
      const resp = result.responses[id];
      const selected = resp?.selectedAnswer ?? null;
      const status: 'correct' | 'incorrect' | 'unanswered' =
        selected === null
          ? 'unanswered'
          : selected === q.correctAnswer
            ? 'correct'
            : 'incorrect';
      return { question: q, selected, status };
    })
    .filter((item) => {
      if (filter === 'all') return true;
      return item.status === filter;
    });

  const scoreTone =
    result.scoreOutOf100 >= 70
      ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
      : result.scoreOutOf100 >= 50
        ? 'text-amber-800 bg-amber-50 border-amber-200'
        : 'text-red-700 bg-red-50 border-red-200';

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* En-tête */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <button
            type="button"
            onClick={onBackHome}
            className="mb-2 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour au tableau de bord
          </button>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Résultats de la simulation
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {result.mode === 'full_500'
              ? 'Simulation complète – 500 questions'
              : `Test rapide – ${result.totalQuestions} questions`}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onRestart(result.mode)}
          className="inline-flex items-center gap-2 rounded-lg bg-[#0F2A4A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#173B66]"
        >
          <RotateCcw className="h-4 w-4" />
          Recommencer une simulation
        </button>
      </div>

      {/* Tableau de bord des résultats */}
      <section className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div
          className={`rounded-xl border p-5 sm:col-span-2 lg:col-span-1 ${scoreTone}`}
        >
          <span className="text-xs font-semibold uppercase tracking-wider">
            Note finale
          </span>
          <p className="mt-2 text-3xl font-extrabold">
            {result.scoreOutOf100}
            <span className="text-lg font-semibold opacity-75">/100</span>
          </p>
          <p className="mt-1 text-sm font-semibold">{result.appreciation}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Réussite
          </span>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {result.successPercentage}%
          </p>
          <p className="mt-1 text-xs text-slate-600">
            <span className="font-semibold text-emerald-700">
              {result.correctCount} bonnes
            </span>{' '}
            ·{' '}
            <span className="font-semibold text-red-700">
              {result.incorrectCount} mauvaises
            </span>
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Non répondues
          </span>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {result.unansweredCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            sur {result.totalQuestions} questions
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Temps utilisé
            </span>
            <Clock className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {formatTime(result.totalTimeSeconds)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Moyenne : {result.averageTimePerQuestion}s / question
          </p>
        </div>
      </section>

      {/* Détail par thème */}
      <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 text-base font-semibold text-slate-900">
          Résultats par thème
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {result.themeBreakdown.map((tb) => (
            <div
              key={tb.theme}
              className="rounded-lg border border-slate-100 bg-slate-50/70 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-slate-800">
                  {tb.theme}
                </span>
                <span className="text-sm font-bold text-[#0F2A4A]">
                  {tb.percentage}%
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className={`h-full rounded-full ${
                    tb.percentage >= 70
                      ? 'bg-emerald-600'
                      : tb.percentage >= 50
                        ? 'bg-amber-500'
                        : 'bg-red-500'
                  }`}
                  style={{ width: `${tb.percentage}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                {tb.correct} bonne{tb.correct > 1 ? 's' : ''} · {tb.incorrect}{' '}
                erreur{tb.incorrect > 1 ? 's' : ''} · {tb.unanswered} sans
                réponse
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Correction détaillée */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Correction de votre simulation
            </h2>
            <p className="text-sm text-slate-500">
              Analysez vos réponses et identifiez les notions à consolider.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ['all', `Toutes (${result.totalQuestions})`],
                ['correct', `Bonnes (${result.correctCount})`],
                ['incorrect', `Mauvaises (${result.incorrectCount})`],
                ['unanswered', `Non répondues (${result.unansweredCount})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  filter === key
                    ? 'bg-[#0F2A4A] text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredItems.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">
              Aucune question ne correspond à ce filtre.
            </p>
          ) : (
            filteredItems.map(({ question, selected, status }) => {
              const borderClass =
                status === 'correct'
                  ? 'border-emerald-200 bg-emerald-50/30'
                  : status === 'incorrect'
                    ? 'border-red-200 bg-red-50/30'
                    : 'border-slate-200 bg-slate-50/50';

              return (
                <article
                  key={question.id}
                  className={`rounded-xl border p-5 ${borderClass}`}
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs font-bold text-white">
                        Question {question.originalNumber}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {question.theme}
                      </span>
                    </div>

                    {status === 'correct' && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Correct
                      </span>
                    )}
                    {status === 'incorrect' && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-800">
                        <XCircle className="h-3.5 w-3.5" />
                        Incorrect
                      </span>
                    )}
                    {status === 'unanswered' && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                        <MinusCircle className="h-3.5 w-3.5" />
                        Non répondue
                      </span>
                    )}
                  </div>

                  <div className="text-sm font-medium text-slate-900 sm:text-base">
                    <MathText text={question.statement} />
                  </div>

                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm">
                      <span className="text-xs font-medium text-slate-500">
                        Votre réponse :
                      </span>
                      <div className="mt-0.5 font-semibold text-slate-900">
                        {selected ? (
                          <span>
                            {selected} —{' '}
                            <MathText text={question.options[selected]} />
                          </span>
                        ) : (
                          <span className="text-slate-500 italic">
                            Aucune réponse
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="rounded-lg border border-emerald-200 bg-white px-3.5 py-2.5 text-sm">
                      <span className="text-xs font-medium text-emerald-700">
                        Bonne réponse :
                      </span>
                      <div className="mt-0.5 font-semibold text-emerald-900">
                        {question.correctAnswer} —{' '}
                        <MathText
                          text={question.options[question.correctAnswer]}
                        />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
