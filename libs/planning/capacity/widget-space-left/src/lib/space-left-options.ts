/** What a market can choose about this widget. */
export interface SpaceLeftOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SPACE_LEFT_DEFAULTS: SpaceLeftOptions = {
  title: 'Floor by store state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSpaceLeftOptions(
  options: Partial<SpaceLeftOptions> = {},
): SpaceLeftOptions {
  const chosen = { ...SPACE_LEFT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
