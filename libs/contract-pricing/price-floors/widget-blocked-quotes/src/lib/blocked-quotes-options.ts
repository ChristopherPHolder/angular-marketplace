/** What a market can choose about this widget. */
export interface BlockedQuotesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BLOCKED_QUOTES_DEFAULTS: BlockedQuotesOptions = {
  title: 'Rules that block',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBlockedQuotesOptions(
  options: Partial<BlockedQuotesOptions> = {},
): BlockedQuotesOptions {
  const chosen = { ...BLOCKED_QUOTES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
