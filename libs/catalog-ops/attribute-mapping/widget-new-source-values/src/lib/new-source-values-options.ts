/** What a market can choose about this widget. */
export interface NewSourceValuesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEW_SOURCE_VALUES_DEFAULTS: NewSourceValuesOptions = {
  title: 'Categories to map',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNewSourceValuesOptions(
  options: Partial<NewSourceValuesOptions> = {},
): NewSourceValuesOptions {
  const chosen = { ...NEW_SOURCE_VALUES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
