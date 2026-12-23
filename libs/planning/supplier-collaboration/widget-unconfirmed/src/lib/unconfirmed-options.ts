/** What a market can choose about this widget. */
export interface UnconfirmedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNCONFIRMED_DEFAULTS: UnconfirmedOptions = {
  title: 'Not yet confirmed',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnconfirmedOptions(
  options: Partial<UnconfirmedOptions> = {},
): UnconfirmedOptions {
  const chosen = { ...UNCONFIRMED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
