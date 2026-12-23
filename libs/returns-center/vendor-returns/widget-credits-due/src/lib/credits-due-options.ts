/** What a market can choose about this widget. */
export interface CreditsDueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CREDITS_DUE_DEFAULTS: CreditsDueOptions = {
  title: 'Credits due',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCreditsDueOptions(
  options: Partial<CreditsDueOptions> = {},
): CreditsDueOptions {
  const chosen = { ...CREDITS_DUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
