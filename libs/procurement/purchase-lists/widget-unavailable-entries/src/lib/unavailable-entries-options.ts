/** What a market can choose about this widget. */
export interface UnavailableEntriesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNAVAILABLE_ENTRIES_DEFAULTS: UnavailableEntriesOptions = {
  title: 'No longer available',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnavailableEntriesOptions(
  options: Partial<UnavailableEntriesOptions> = {},
): UnavailableEntriesOptions {
  const chosen = { ...UNAVAILABLE_ENTRIES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
