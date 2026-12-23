/** What a market can choose about this widget. */
export interface SavedVisitsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SAVED_VISITS_DEFAULTS: SavedVisitsOptions = {
  title: 'Visits saved',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSavedVisitsOptions(
  options: Partial<SavedVisitsOptions> = {},
): SavedVisitsOptions {
  const chosen = { ...SAVED_VISITS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
