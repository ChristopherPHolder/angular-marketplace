/** What a market can choose about this widget. */
export interface NearNextLevelOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEAR_NEXT_LEVEL_DEFAULTS: NearNextLevelOptions = {
  title: 'Close to the next level',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNearNextLevelOptions(
  options: Partial<NearNextLevelOptions> = {},
): NearNextLevelOptions {
  const chosen = { ...NEAR_NEXT_LEVEL_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
