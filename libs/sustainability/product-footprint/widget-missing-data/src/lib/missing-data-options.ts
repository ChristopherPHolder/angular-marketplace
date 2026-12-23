/** What a market can choose about this widget. */
export interface MissingDataOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MISSING_DATA_DEFAULTS: MissingDataOptions = {
  title: 'Missing data',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMissingDataOptions(
  options: Partial<MissingDataOptions> = {},
): MissingDataOptions {
  const chosen = { ...MISSING_DATA_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
