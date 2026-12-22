/** One of a few answers. The label is in English, for the `text` pipe. */
export interface QuestionOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type QuestionStatus = 'open' | 'answered' | 'hidden';

/** In the order things usually go. */
export const QUESTION_STATUSES: readonly QuestionOption<QuestionStatus>[] = [
  { value: 'open', label: 'Waiting for an answer', tone: 'warning' },
  { value: 'answered', label: 'Answered', tone: 'success' },
  { value: 'hidden', label: 'Hidden', tone: 'neutral' },
];

/** How to show an answer: `questionOption(QUESTION_STATUSES, question.status)`. */
export function questionOption<Value extends string>(
  options: readonly QuestionOption<Value>[],
  value: Value,
): QuestionOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
