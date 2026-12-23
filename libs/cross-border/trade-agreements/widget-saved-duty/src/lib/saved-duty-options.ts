/** What a market can choose about this widget. */
export interface SavedDutyOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SAVED_DUTY_DEFAULTS: SavedDutyOptions = {
  title: 'Duty saved',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSavedDutyOptions(
  options: Partial<SavedDutyOptions> = {},
): SavedDutyOptions {
  const chosen = { ...SAVED_DUTY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
