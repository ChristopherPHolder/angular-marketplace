/** What a market can choose about this widget. */
export interface IslandSurchargesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ISLAND_SURCHARGES_DEFAULTS: IslandSurchargesOptions = {
  title: 'Abroad and island rates',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readIslandSurchargesOptions(
  options: Partial<IslandSurchargesOptions> = {},
): IslandSurchargesOptions {
  const chosen = { ...ISLAND_SURCHARGES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
