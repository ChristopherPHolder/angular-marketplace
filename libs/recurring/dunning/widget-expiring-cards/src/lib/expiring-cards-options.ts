/** What a market can choose about this widget. */
export interface ExpiringCardsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPIRING_CARDS_DEFAULTS: ExpiringCardsOptions = {
  title: 'Cards to watch',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readExpiringCardsOptions(
  options: Partial<ExpiringCardsOptions> = {},
): ExpiringCardsOptions {
  const chosen = { ...EXPIRING_CARDS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
