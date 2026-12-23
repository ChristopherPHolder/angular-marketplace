/** What a market can choose about this widget. */
export interface BlockedExpansionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BLOCKED_EXPANSIONS_DEFAULTS: BlockedExpansionsOptions = {
  title: 'Markets not open',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBlockedExpansionsOptions(
  options: Partial<BlockedExpansionsOptions> = {},
): BlockedExpansionsOptions {
  const chosen = { ...BLOCKED_EXPANSIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
