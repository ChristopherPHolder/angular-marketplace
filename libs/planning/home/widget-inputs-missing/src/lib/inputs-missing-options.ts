/** What a market can choose about this widget. */
export interface InputsMissingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const INPUTS_MISSING_DEFAULTS: InputsMissingOptions = {
  title: 'Inputs missing',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readInputsMissingOptions(
  options: Partial<InputsMissingOptions> = {},
): InputsMissingOptions {
  const chosen = { ...INPUTS_MISSING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
