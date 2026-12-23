/** What a market can choose about this widget. */
export interface DeferredBalanceOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DEFERRED_BALANCE_DEFAULTS: DeferredBalanceOptions = {
  title: 'Balance by side',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDeferredBalanceOptions(
  options: Partial<DeferredBalanceOptions> = {},
): DeferredBalanceOptions {
  const chosen = { ...DEFERRED_BALANCE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
