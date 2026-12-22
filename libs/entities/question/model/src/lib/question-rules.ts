import type { Question } from './question';
import type { QuestionStatus } from './question-options';

/** What to call one, in a list or a page title. */
export function questionTitle(question: Question): string {
  return question.text;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<QuestionStatus, readonly QuestionStatus[]>> = {
  open: ['answered', 'hidden'],
  answered: ['hidden'],
  hidden: ['open'],
};

const OPEN: readonly QuestionStatus[] = ['open'];

export function nextQuestionStatuses({
  status,
}: Pick<Question, 'status'>): readonly QuestionStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canQuestionBecome(
  { status }: Pick<Question, 'status'>,
  next: QuestionStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isQuestionOpen({ status }: Pick<Question, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Answered ones first, then what helped most people. */
export function mostUsefulQuestions(
  questions: readonly Question[],
  limit = 3,
): readonly Question[] {
  return questions
    .filter(({ status }) => status !== 'hidden')
    .sort(
      (one, other) =>
        Number(Boolean(other.answer)) - Number(Boolean(one.answer)) ||
        other.helpful - one.helpful,
    )
    .slice(0, limit);
}
