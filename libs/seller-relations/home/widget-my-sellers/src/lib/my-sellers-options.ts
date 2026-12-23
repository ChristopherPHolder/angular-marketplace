/** What a market can choose about this widget. */
export interface MySellersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MY_SELLERS_DEFAULTS: MySellersOptions = {
  title: 'My sellers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMySellersOptions(
  options: Partial<MySellersOptions> = {},
): MySellersOptions {
  const chosen = { ...MY_SELLERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
