import type { FormAnswer } from './form-answer';
import type { FormAnswerStatus } from './form-answer-options';

/** What to call one, in a list or a page title. */
export function formAnswerTitle(formAnswer: FormAnswer): string {
  return formAnswer.from;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<FormAnswerStatus, readonly FormAnswerStatus[]>> = {
  new: ['read', 'done', 'spam'],
  read: ['done', 'spam'],
  done: ['read'],
  spam: ['read'],
};

const OPEN: readonly FormAnswerStatus[] = ['new', 'read'];

export function nextFormAnswerStatuses({
  status,
}: Pick<FormAnswer, 'status'>): readonly FormAnswerStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canFormAnswerBecome(
  { status }: Pick<FormAnswer, 'status'>,
  next: FormAnswerStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isFormAnswerOpen({
  status,
}: Pick<FormAnswer, 'status'>): boolean {
  return OPEN.includes(status);
}
