/** One of a few answers. The label is in English, for the `text` pipe. */
export interface FormOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type FormStatus = 'draft' | 'open' | 'closed' | 'archived';

/** In the order things usually go. */
export const FORM_STATUSES: readonly FormOption<FormStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'open', label: 'Open', tone: 'success' },
  { value: 'closed', label: 'Closed', tone: 'neutral' },
  { value: 'archived', label: 'Archived', tone: 'neutral' },
];

export type FormKind = 'form' | 'survey' | 'poll' | 'content-type';

export const FORM_KIND_OPTIONS: readonly FormOption<FormKind>[] = [
  { value: 'form', label: 'Form', tone: 'primary' },
  { value: 'survey', label: 'Survey', tone: 'success' },
  { value: 'poll', label: 'Poll', tone: 'neutral' },
  { value: 'content-type', label: 'Content type', tone: 'neutral' },
];

/** How to show an answer: `formOption(FORM_STATUSES, form.status)`. */
export function formOption<Value extends string>(
  options: readonly FormOption<Value>[],
  value: Value,
): FormOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
