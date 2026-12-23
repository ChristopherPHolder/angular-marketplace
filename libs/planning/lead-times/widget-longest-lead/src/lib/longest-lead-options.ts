/** What a market can choose about this widget. */
export interface LongestLeadOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LONGEST_LEAD_DEFAULTS: LongestLeadOptions = {
  title: 'Longest lead times',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLongestLeadOptions(
  options: Partial<LongestLeadOptions> = {},
): LongestLeadOptions {
  const chosen = { ...LONGEST_LEAD_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
