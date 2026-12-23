/** What a market can choose about this widget. */
export interface StrategyMixOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STRATEGY_MIX_DEFAULTS: StrategyMixOptions = {
  title: 'Strategy mix',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readStrategyMixOptions(
  options: Partial<StrategyMixOptions> = {},
): StrategyMixOptions {
  const chosen = { ...STRATEGY_MIX_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
