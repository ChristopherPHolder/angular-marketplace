/** What a market can choose about this widget. */
export interface UnreturnedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNRETURNED_DEFAULTS: UnreturnedOptions = {
  title: 'Not yet returned',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnreturnedOptions(
  options: Partial<UnreturnedOptions> = {},
): UnreturnedOptions {
  const chosen = { ...UNRETURNED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
