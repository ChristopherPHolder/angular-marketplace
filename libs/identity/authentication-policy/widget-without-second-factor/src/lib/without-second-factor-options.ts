/** What a market can choose about this widget. */
export interface WithoutSecondFactorOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WITHOUT_SECOND_FACTOR_DEFAULTS: WithoutSecondFactorOptions = {
  title: 'Without second factor',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWithoutSecondFactorOptions(
  options: Partial<WithoutSecondFactorOptions> = {},
): WithoutSecondFactorOptions {
  const chosen = { ...WITHOUT_SECOND_FACTOR_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
