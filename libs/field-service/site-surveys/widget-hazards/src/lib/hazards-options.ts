/** What a market can choose about this widget. */
export interface HazardsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const HAZARDS_DEFAULTS: HazardsOptions = {
  title: 'Hazard checks to write',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readHazardsOptions(
  options: Partial<HazardsOptions> = {},
): HazardsOptions {
  const chosen = { ...HAZARDS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
