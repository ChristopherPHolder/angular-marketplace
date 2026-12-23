/** What a market can choose about this widget. */
export interface TrainingDueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TRAINING_DUE_DEFAULTS: TrainingDueOptions = {
  title: 'Training due',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTrainingDueOptions(
  options: Partial<TrainingDueOptions> = {},
): TrainingDueOptions {
  const chosen = { ...TRAINING_DUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
