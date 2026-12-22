/** One of a few answers. The label is in English, for the `text` pipe. */
export interface FormAnswerOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type FormAnswerStatus = 'new' | 'read' | 'done' | 'spam';

/** In the order things usually go. */
export const FORM_ANSWER_STATUSES: readonly FormAnswerOption<FormAnswerStatus>[] =
  [
    { value: 'new', label: 'New', tone: 'primary' },
    { value: 'read', label: 'Read', tone: 'neutral' },
    { value: 'done', label: 'Done', tone: 'success' },
    { value: 'spam', label: 'Spam', tone: 'danger' },
  ];

export type FormAnswerPlace = 'page' | 'email' | 'store';

export const FORM_ANSWER_PLACE_OPTIONS: readonly FormAnswerOption<FormAnswerPlace>[] =
  [
    { value: 'page', label: 'On a page', tone: 'neutral' },
    { value: 'email', label: 'From an email', tone: 'neutral' },
    { value: 'store', label: 'In a store', tone: 'neutral' },
  ];

/** How to show an answer: `formAnswerOption(FORM_ANSWER_STATUSES, formAnswer.status)`. */
export function formAnswerOption<Value extends string>(
  options: readonly FormAnswerOption<Value>[],
  value: Value,
): FormAnswerOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
