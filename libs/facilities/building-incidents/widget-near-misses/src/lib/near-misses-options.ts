/** What a market can choose about this widget. */
export interface NearMissesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEAR_MISSES_DEFAULTS: NearMissesOptions = {
  title: 'Incidents by severity',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNearMissesOptions(
  options: Partial<NearMissesOptions> = {},
): NearMissesOptions {
  const chosen = { ...NEAR_MISSES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
