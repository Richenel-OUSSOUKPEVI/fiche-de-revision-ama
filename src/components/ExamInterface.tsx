import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Grid,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  DIFFICULTY_LABELS,
  type AnswerOption,
  type Question,
  type SimulationSession,
  type UserSettings,
} from '../types/exam';
import { getQuestionDurationSeconds } from '../utils/simulationEngine';
import { ConfirmDialog } from './ConfirmDialog';
import { MathText } from './MathText';

interface ExamInterfaceProps {
  session: SimulationSession;
  questionsById: Record<number, Question>;
  settings: UserSettings;
  onUpdateSession: (next: SimulationSession) => void;
  onFinishExam: (finalSession: SimulationSession) => void;
}

const OPTION_KEYS: AnswerOption[] = ['A', 'B', 'C', 'D'];

export function ExamInterface({
  session,
  questionsById,
  settings,
  onUpdateSession,
  onFinishExam,
}: ExamInterfaceProps) {
  const [confirmFinishOpen, setConfirmFinishOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const totalQuestions = session.questionIds.length;
  const currentQuestionId = session.questionIds[session.currentIndex];
  const currentQuestion = questionsById[currentQuestionId];
  const currentResponse = session.responses[currentQuestionId];
  const maxDuration = getQuestionDurationSeconds(currentQuestion, settings);
  const remaining = session.remainingSecondsForCurrent;

  const answeredCount = session.questionIds.filter(
    (id) => session.responses[id]?.selectedAnswer !== null,
  ).length;

  // Chronomètre individuel par question
  useEffect(() => {
    if (session.isCompleted) return;

    const timer = window.setInterval(() => {
      const nextRemaining = session.remainingSecondsForCurrent - 1;
      const currentResp = session.responses[currentQuestionId];
      const nextTimeSpent = (currentResp?.timeSpentSeconds ?? 0) + 1;

      if (nextRemaining <= 0) {
        // Temps écoulé : marquer la question comme non répondue si aucune réponse n'a été sélectionnée
        const updatedResponses = {
          ...session.responses,
          [currentQuestionId]: {
            questionId: currentQuestionId,
            selectedAnswer: currentResp?.selectedAnswer ?? null,
            timeSpentSeconds: nextTimeSpent,
            expired: currentResp?.selectedAnswer === null,
          },
        };

        const isLast = session.currentIndex >= totalQuestions - 1;
        if (isLast) {
          onFinishExam({
            ...session,
            responses: updatedResponses,
            remainingSecondsForCurrent: 0,
            isCompleted: true,
          });
        } else {
          const nextIndex = session.currentIndex + 1;
          const nextQ = questionsById[session.questionIds[nextIndex]];
          const nextDur = nextQ
            ? getQuestionDurationSeconds(nextQ, settings)
            : 12;

          onUpdateSession({
            ...session,
            currentIndex: nextIndex,
            responses: updatedResponses,
            remainingSecondsForCurrent: nextDur,
          });
        }
      } else {
        onUpdateSession({
          ...session,
          responses: {
            ...session.responses,
            [currentQuestionId]: {
              questionId: currentQuestionId,
              selectedAnswer: currentResp?.selectedAnswer ?? null,
              timeSpentSeconds: nextTimeSpent,
              expired: currentResp?.expired ?? false,
            },
          },
          remainingSecondsForCurrent: nextRemaining,
        });
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [
    session,
    currentQuestionId,
    totalQuestions,
    questionsById,
    settings,
    onUpdateSession,
    onFinishExam,
  ]);

  const handleSelectOption = (option: AnswerOption) => {
    onUpdateSession({
      ...session,
      responses: {
        ...session.responses,
        [currentQuestionId]: {
          questionId: currentQuestionId,
          selectedAnswer: option,
          timeSpentSeconds: currentResponse?.timeSpentSeconds ?? 0,
          expired: false,
        },
      },
    });
  };

  const goToIndex = (targetIndex: number) => {
    if (targetIndex < 0 || targetIndex >= totalQuestions) return;
    const targetQ = questionsById[session.questionIds[targetIndex]];
    const nextDur = targetQ
      ? getQuestionDurationSeconds(targetQ, settings)
      : 12;

    onUpdateSession({
      ...session,
      currentIndex: targetIndex,
      remainingSecondsForCurrent: nextDur,
    });
    setMobileNavOpen(false);
  };

  const progressPct = Math.round(
    ((session.currentIndex + 1) / totalQuestions) * 100,
  );
  const timerPct = Math.max(
    0,
    Math.min(100, Math.round((remaining / maxDuration) * 100)),
  );

  // Apparence discrète selon le temps restant
  const isCritical = remaining <= 2;
  const isLow = remaining > 2 && remaining <= 4;

  const timerBadgeClass = isCritical
    ? 'border-red-300 bg-red-50 text-red-700'
    : isLow
      ? 'border-amber-300 bg-amber-50 text-amber-800'
      : 'border-slate-200 bg-slate-50 text-slate-800';

  const timerBarClass = isCritical
    ? 'bg-red-600'
    : isLow
      ? 'bg-amber-500'
      : 'bg-[#0F2A4A]';

  if (!currentQuestion) return null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      {/* BARRE SUPÉRIEURE */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0F2A4A] text-xs font-bold text-white">
              ML
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-slate-900 truncate">
                PrepMLOps
              </p>
              <p className="text-xs text-slate-500 truncate">
                {session.mode === 'full_500'
                  ? 'Simulation complète – 500 questions'
                  : `Test rapide – ${totalQuestions} questions`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden sm:block text-right">
              <p className="text-xs font-medium text-slate-500">Progression</p>
              <p className="text-sm font-bold text-slate-900">
                {session.currentIndex + 1} / {totalQuestions}
              </p>
            </div>

            {/* Chronomètre */}
            <div
              className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 transition-colors duration-200 ${timerBadgeClass}`}
              aria-live="polite"
            >
              <Clock className="h-4 w-4 shrink-0" />
              <span className="font-mono text-base font-bold tabular-nums">
                {String(remaining).padStart(2, '0')}s
              </span>
            </div>

            {/* Bouton grille mobile */}
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 lg:hidden"
              aria-label="Ouvrir la navigation des questions"
            >
              <Grid className="h-4 w-4" />
              <span>
                {session.currentIndex + 1}/{totalQuestions}
              </span>
            </button>
          </div>
        </div>

        {/* Barre de progression globale + barre temporelle */}
        <div className="h-1 w-full bg-slate-100">
          <div
            className="h-full bg-slate-400 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <div className="h-1.5 w-full bg-slate-100">
          <div
            className={`h-full transition-all duration-500 ${timerBarClass}`}
            style={{ width: `${timerPct}%` }}
          />
        </div>
      </header>

      {/* CORPS PRINCIPAL */}
      <main className="mx-auto grid w-full max-w-6xl flex-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12 lg:py-8">
        {/* ZONE CENTRALE : QUESTION */}
        <section className="flex flex-col justify-between lg:col-span-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center rounded-md bg-[#0F2A4A] px-2.5 py-1 text-xs font-bold text-white">
                  Question {currentQuestion.originalNumber}
                </span>
                <span className="text-sm font-semibold text-slate-700">
                  {currentQuestion.theme}
                </span>
              </div>
              <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                {DIFFICULTY_LABELS[currentQuestion.difficulty]} · {maxDuration}s
              </span>
            </div>

            <div className="text-base leading-relaxed font-medium text-slate-900 sm:text-lg">
              <MathText text={currentQuestion.statement} />
            </div>

            {/* 4 PROPOSITIONS */}
            <div className="mt-7 grid gap-3">
              {OPTION_KEYS.map((key) => {
                const isSelected = currentResponse?.selectedAnswer === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleSelectOption(key)}
                    className={`group flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
                      isSelected
                        ? 'border-[#0F2A4A] bg-blue-50/70 ring-1 ring-[#0F2A4A]'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/80'
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition ${
                        isSelected
                          ? 'bg-[#0F2A4A] text-white'
                          : 'bg-slate-100 text-slate-700 group-hover:bg-slate-200'
                      }`}
                    >
                      {key}
                    </span>
                    <span className="text-sm font-medium text-slate-800 sm:text-base">
                      <MathText text={currentQuestion.options[key]} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* BOUTONS DU BAS */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                disabled={session.currentIndex === 0}
                onClick={() => goToIndex(session.currentIndex - 1)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ChevronLeft className="h-4 w-4" />
                Question précédente
              </button>

              <button
                type="button"
                disabled={session.currentIndex >= totalQuestions - 1}
                onClick={() => goToIndex(session.currentIndex + 1)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2A4A] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#173B66] disabled:cursor-not-allowed disabled:opacity-45"
              >
                Question suivante
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setConfirmFinishOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-50"
            >
              <Flag className="h-4 w-4" />
              Terminer l&apos;examen
            </button>
          </div>
        </section>

        {/* PANNEAU DE NAVIGATION DESKTOP */}
        <aside className="hidden lg:block lg:col-span-4">
          <div className="sticky top-24 rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-900">
                Navigation
              </h2>
              <span className="text-xs text-slate-500">
                {answeredCount}/{totalQuestions} répondues
              </span>
            </div>

            <div className="mb-4 flex flex-wrap gap-3 text-[11px] text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#0F2A4A]" />
                Actuelle
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600" />
                Répondue
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs border border-slate-300 bg-slate-100" />
                Non répondue
              </span>
            </div>

            <div className="grid max-h-[60vh] grid-cols-5 gap-1.5 overflow-y-auto pr-1">
              {session.questionIds.map((qId, idx) => {
                const isCurrent = idx === session.currentIndex;
                const isAnswered =
                  session.responses[qId]?.selectedAnswer !== null;
                return (
                  <button
                    key={qId}
                    type="button"
                    onClick={() => goToIndex(idx)}
                    className={`h-8 rounded-md text-xs font-semibold transition ${
                      isCurrent
                        ? 'bg-[#0F2A4A] text-white ring-2 ring-blue-300'
                        : isAnswered
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                          : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </main>

      {/* TIROIR DE NAVIGATION MOBILE */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-40 flex justify-end bg-slate-900/40 lg:hidden">
          <div className="flex h-full w-80 max-w-full flex-col bg-white p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-sm font-semibold text-slate-900">
                Questions ({answeredCount}/{totalQuestions})
              </h2>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
                aria-label="Fermer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid flex-1 grid-cols-5 gap-2 overflow-y-auto content-start">
              {session.questionIds.map((qId, idx) => {
                const isCurrent = idx === session.currentIndex;
                const isAnswered =
                  session.responses[qId]?.selectedAnswer !== null;
                return (
                  <button
                    key={qId}
                    type="button"
                    onClick={() => goToIndex(idx)}
                    className={`h-9 rounded-md text-xs font-semibold ${
                      isCurrent
                        ? 'bg-[#0F2A4A] text-white'
                        : isAnswered
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-slate-50 text-slate-600 border border-slate-200'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* MODALE DE CONFIRMATION FIN D'EXAMEN */}
      <ConfirmDialog
        open={confirmFinishOpen}
        title="Terminer l'examen maintenant ?"
        description={
          answeredCount < totalQuestions
            ? `Vous avez répondu à ${answeredCount} question(s) sur ${totalQuestions}. Les questions non répondues seront comptabilisées comme incorrectes.`
            : `Vous avez répondu à toutes les ${totalQuestions} questions. Confirmez-vous la soumission de votre copie ?`
        }
        confirmLabel="Terminer et voir ma note"
        variant="primary"
        onConfirm={() => {
          setConfirmFinishOpen(false);
          onFinishExam({ ...session, isCompleted: true });
        }}
        onCancel={() => setConfirmFinishOpen(false)}
      />
    </div>
  );
}
