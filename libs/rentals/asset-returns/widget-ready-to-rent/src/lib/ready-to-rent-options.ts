/** What a market can choose about this widget. */
export interface ReadyToRentOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const READY_TO_RENT_DEFAULTS: ReadyToRentOptions = {
  title: 'Ready to rent',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readReadyToRentOptions(
  options: Partial<ReadyToRentOptions> = {},
): ReadyToRentOptions {
  const chosen = { ...READY_TO_RENT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
