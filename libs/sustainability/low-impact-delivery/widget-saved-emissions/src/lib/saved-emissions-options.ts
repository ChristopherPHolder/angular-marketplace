/** What a market can choose about this widget. */
export interface SavedEmissionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SAVED_EMISSIONS_DEFAULTS: SavedEmissionsOptions = {
  title: 'Carriers by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSavedEmissionsOptions(
  options: Partial<SavedEmissionsOptions> = {},
): SavedEmissionsOptions {
  const chosen = { ...SAVED_EMISSIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
