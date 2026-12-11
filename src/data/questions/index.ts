import type { Question } from '../../types/exam';
import { OFFICIAL_ANSWER_KEY } from '../answerKey';
import { THEME1_QUESTIONS, type RawQuestion } from './theme1_maths';
import { THEME2_QUESTIONS } from './theme2_algebre';
import { THEME3_QUESTIONS } from './theme3_probas';
import { THEME4_QUESTIONS } from './theme4_stats';
import { THEME5_QUESTIONS } from './theme5_algo';
import { THEME6_QUESTIONS } from './theme6_logique';
import { THEME7_QUESTIONS } from './theme7_enigmes';

const RAW_QUESTIONS: RawQuestion[] = [
  ...THEME1_QUESTIONS,
  ...THEME2_QUESTIONS,
  ...THEME3_QUESTIONS,
  ...THEME4_QUESTIONS,
  ...THEME5_QUESTIONS,
  ...THEME6_QUESTIONS,
  ...THEME7_QUESTIONS,
];

export const QUESTIONS: Question[] = RAW_QUESTIONS.map((q) => {
  const correctAnswer = OFFICIAL_ANSWER_KEY[q.originalNumber];
  if (!correctAnswer) {
    throw new Error(`Missing official answer for question ${q.originalNumber}`);
  }
  return {
    id: q.originalNumber,
    originalNumber: q.originalNumber,
    theme: q.theme,
    difficulty: q.difficulty,
    statement: q.statement,
    options: q.options,
    correctAnswer,
  };
});

export const QUESTIONS_BY_ID: Record<number, Question> = Object.fromEntries(
  QUESTIONS.map((q) => [q.id, q]),
);
