/** What a market can choose about this widget. */
export interface EvaluatorProgressOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const EVALUATOR_PROGRESS_DEFAULTS: EvaluatorProgressOptions = {
  title: 'Proposals evaluated',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readEvaluatorProgressOptions(
  options: Partial<EvaluatorProgressOptions> = {},
): EvaluatorProgressOptions {
  return { ...EVALUATOR_PROGRESS_DEFAULTS, ...options };
}
