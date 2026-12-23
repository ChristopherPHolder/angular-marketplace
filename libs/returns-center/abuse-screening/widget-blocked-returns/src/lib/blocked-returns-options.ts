/** What a market can choose about this widget. */
export interface BlockedReturnsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BLOCKED_RETURNS_DEFAULTS: BlockedReturnsOptions = {
  title: 'Blocked from returning',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBlockedReturnsOptions(
  options: Partial<BlockedReturnsOptions> = {},
): BlockedReturnsOptions {
  const chosen = { ...BLOCKED_RETURNS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
