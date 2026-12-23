/** What a market can choose about this widget. */
export interface ContinueLearningOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CONTINUE_LEARNING_DEFAULTS: ContinueLearningOptions = {
  title: 'Continue learning',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readContinueLearningOptions(
  options: Partial<ContinueLearningOptions> = {},
): ContinueLearningOptions {
  const chosen = { ...CONTINUE_LEARNING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
