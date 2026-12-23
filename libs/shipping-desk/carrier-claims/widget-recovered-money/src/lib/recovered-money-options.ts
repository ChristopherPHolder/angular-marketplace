/** What a market can choose about this widget. */
export interface RecoveredMoneyOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RECOVERED_MONEY_DEFAULTS: RecoveredMoneyOptions = {
  title: 'Money claimed',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRecoveredMoneyOptions(
  options: Partial<RecoveredMoneyOptions> = {},
): RecoveredMoneyOptions {
  const chosen = { ...RECOVERED_MONEY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
