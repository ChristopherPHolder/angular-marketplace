/** What a market can choose about this widget. */
export interface UnsuccessfulBiddersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNSUCCESSFUL_BIDDERS_DEFAULTS: UnsuccessfulBiddersOptions = {
  title: 'Offers that were turned down',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnsuccessfulBiddersOptions(
  options: Partial<UnsuccessfulBiddersOptions> = {},
): UnsuccessfulBiddersOptions {
  const chosen = { ...UNSUCCESSFUL_BIDDERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
