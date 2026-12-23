/** What a market can choose about this widget. */
export interface EvaluationsTodayOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const EVALUATIONS_TODAY_DEFAULTS: EvaluationsTodayOptions = {
  title: 'Busiest rules',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readEvaluationsTodayOptions(
  options: Partial<EvaluationsTodayOptions> = {},
): EvaluationsTodayOptions {
  return { ...EVALUATIONS_TODAY_DEFAULTS, ...options };
}
