/** What a market can choose about this widget. */
export interface OutdatedCopiesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OUTDATED_COPIES_DEFAULTS: OutdatedCopiesOptions = {
  title: 'Outdated copies',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOutdatedCopiesOptions(
  options: Partial<OutdatedCopiesOptions> = {},
): OutdatedCopiesOptions {
  const chosen = { ...OUTDATED_COPIES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
