/** What a market can choose about this widget. */
export interface SavedForLaterOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SAVED_FOR_LATER_DEFAULTS: SavedForLaterOptions = {
  title: 'Kept for later',
  count: 6,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSavedForLaterOptions(
  options: Partial<SavedForLaterOptions> = {},
): SavedForLaterOptions {
  const chosen = { ...SAVED_FOR_LATER_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
