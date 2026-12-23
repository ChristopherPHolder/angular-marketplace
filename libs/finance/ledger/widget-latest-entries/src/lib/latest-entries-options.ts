/** What a market can choose about this widget. */
export interface LatestEntriesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LATEST_ENTRIES_DEFAULTS: LatestEntriesOptions = {
  title: 'Latest entries',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLatestEntriesOptions(
  options: Partial<LatestEntriesOptions> = {},
): LatestEntriesOptions {
  const chosen = { ...LATEST_ENTRIES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
