/** What a market can choose about this widget. */
export interface LatestNotesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LATEST_NOTES_DEFAULTS: LatestNotesOptions = {
  title: 'Latest notes',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLatestNotesOptions(
  options: Partial<LatestNotesOptions> = {},
): LatestNotesOptions {
  const chosen = { ...LATEST_NOTES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
