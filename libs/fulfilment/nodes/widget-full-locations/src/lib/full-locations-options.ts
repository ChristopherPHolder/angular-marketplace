/** What a market can choose about this widget. */
export interface FullLocationsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FULL_LOCATIONS_DEFAULTS: FullLocationsOptions = {
  title: 'Full locations',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFullLocationsOptions(
  options: Partial<FullLocationsOptions> = {},
): FullLocationsOptions {
  const chosen = { ...FULL_LOCATIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
