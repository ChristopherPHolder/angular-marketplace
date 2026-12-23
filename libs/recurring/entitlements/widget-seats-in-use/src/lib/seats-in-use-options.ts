/** What a market can choose about this widget. */
export interface SeatsInUseOptions {
  readonly title: string;
  readonly target: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SEATS_IN_USE_DEFAULTS: SeatsInUseOptions = {
  title: 'Seats in use',
  target: 100,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSeatsInUseOptions(
  options: Partial<SeatsInUseOptions> = {},
): SeatsInUseOptions {
  const chosen = { ...SEATS_IN_USE_DEFAULTS, ...options };
  return {
    ...chosen,
    target: Math.min(1000, Math.max(1, chosen.target)),
  };
}
