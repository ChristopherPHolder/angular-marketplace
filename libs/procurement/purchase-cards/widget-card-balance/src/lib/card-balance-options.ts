/** What a market can choose about this widget. */
export interface CardBalanceOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CARD_BALANCE_DEFAULTS: CardBalanceOptions = {
  title: 'Spent on cards',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCardBalanceOptions(
  options: Partial<CardBalanceOptions> = {},
): CardBalanceOptions {
  return { ...CARD_BALANCE_DEFAULTS, ...options };
}
