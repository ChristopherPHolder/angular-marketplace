/** What a market can choose about this widget. */
export interface MissingValuesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MISSING_VALUES_DEFAULTS: MissingValuesOptions = {
  title: 'Where values are missing',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMissingValuesOptions(
  options: Partial<MissingValuesOptions> = {},
): MissingValuesOptions {
  const chosen = { ...MISSING_VALUES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
