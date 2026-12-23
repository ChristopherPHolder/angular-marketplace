/** What a market can choose about this widget. */
export interface MissingDetailsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MISSING_DETAILS_DEFAULTS: MissingDetailsOptions = {
  title: 'Missing details',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMissingDetailsOptions(
  options: Partial<MissingDetailsOptions> = {},
): MissingDetailsOptions {
  const chosen = { ...MISSING_DETAILS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
