/** What a market can choose about this widget. */
export interface NextPickupsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_PICKUPS_DEFAULTS: NextPickupsOptions = {
  title: 'Next pickups',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNextPickupsOptions(
  options: Partial<NextPickupsOptions> = {},
): NextPickupsOptions {
  const chosen = { ...NEXT_PICKUPS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
