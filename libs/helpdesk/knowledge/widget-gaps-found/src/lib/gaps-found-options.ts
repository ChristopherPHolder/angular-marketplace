/** What a market can choose about this widget. */
export interface GapsFoundOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const GAPS_FOUND_DEFAULTS: GapsFoundOptions = {
  title: 'Articles still to write',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readGapsFoundOptions(
  options: Partial<GapsFoundOptions> = {},
): GapsFoundOptions {
  const chosen = { ...GAPS_FOUND_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
