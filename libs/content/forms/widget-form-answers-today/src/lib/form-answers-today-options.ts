/** What a market can choose about this widget. */
export interface FormAnswersTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FORM_ANSWERS_TODAY_DEFAULTS: FormAnswersTodayOptions = {
  title: 'Latest answers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFormAnswersTodayOptions(
  options: Partial<FormAnswersTodayOptions> = {},
): FormAnswersTodayOptions {
  const chosen = { ...FORM_ANSWERS_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
