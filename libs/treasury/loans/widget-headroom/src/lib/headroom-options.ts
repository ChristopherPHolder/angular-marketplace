/** What a market can choose about this widget. */
export interface HeadroomOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const HEADROOM_DEFAULTS: HeadroomOptions = {
  title: 'Loan bookings',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readHeadroomOptions(
  options: Partial<HeadroomOptions> = {},
): HeadroomOptions {
  const chosen = { ...HEADROOM_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
