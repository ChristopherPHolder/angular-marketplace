/** What a market can choose about this widget. */
export interface StepsFailingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STEPS_FAILING_DEFAULTS: StepsFailingOptions = {
  title: 'Steps failing',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readStepsFailingOptions(
  options: Partial<StepsFailingOptions> = {},
): StepsFailingOptions {
  const chosen = { ...STEPS_FAILING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
