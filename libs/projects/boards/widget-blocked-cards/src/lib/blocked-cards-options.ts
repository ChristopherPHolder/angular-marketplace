/** What a market can choose about this widget. */
export interface BlockedCardsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BLOCKED_CARDS_DEFAULTS: BlockedCardsOptions = {
  title: 'Blocked cards',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBlockedCardsOptions(
  options: Partial<BlockedCardsOptions> = {},
): BlockedCardsOptions {
  const chosen = { ...BLOCKED_CARDS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
