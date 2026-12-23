/** What a market can choose about this widget. */
export interface GapsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const GAPS_DEFAULTS: GapsOptions = {
  title: 'Gaps in the data',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readGapsOptions(
  options: Partial<GapsOptions> = {},
): GapsOptions {
  const chosen = { ...GAPS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
