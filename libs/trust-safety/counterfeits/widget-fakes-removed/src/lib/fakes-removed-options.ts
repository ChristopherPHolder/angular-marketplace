/** What a market can choose about this widget. */
export interface FakesRemovedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FAKES_REMOVED_DEFAULTS: FakesRemovedOptions = {
  title: 'Fakes removed',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFakesRemovedOptions(
  options: Partial<FakesRemovedOptions> = {},
): FakesRemovedOptions {
  const chosen = { ...FAKES_REMOVED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
