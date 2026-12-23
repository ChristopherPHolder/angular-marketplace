/** What a market can choose about this widget. */
export interface AssessmentsDueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ASSESSMENTS_DUE_DEFAULTS: AssessmentsDueOptions = {
  title: 'Assessments due',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAssessmentsDueOptions(
  options: Partial<AssessmentsDueOptions> = {},
): AssessmentsDueOptions {
  const chosen = { ...ASSESSMENTS_DUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
