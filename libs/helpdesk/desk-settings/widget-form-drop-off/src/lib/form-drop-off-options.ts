/** What a market can choose about this widget. */
export interface FormDropOffOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FORM_DROP_OFF_DEFAULTS: FormDropOffOptions = {
  title: 'Forms by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFormDropOffOptions(
  options: Partial<FormDropOffOptions> = {},
): FormDropOffOptions {
  const chosen = { ...FORM_DROP_OFF_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
