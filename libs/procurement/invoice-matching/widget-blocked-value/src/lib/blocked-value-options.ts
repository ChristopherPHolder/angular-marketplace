/** What a market can choose about this widget. */
export interface BlockedValueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BLOCKED_VALUE_DEFAULTS: BlockedValueOptions = {
  title: 'Money held up',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBlockedValueOptions(
  options: Partial<BlockedValueOptions> = {},
): BlockedValueOptions {
  const chosen = { ...BLOCKED_VALUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
