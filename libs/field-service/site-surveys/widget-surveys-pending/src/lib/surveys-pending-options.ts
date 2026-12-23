/** What a market can choose about this widget. */
export interface SurveysPendingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SURVEYS_PENDING_DEFAULTS: SurveysPendingOptions = {
  title: 'Surveys pending',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSurveysPendingOptions(
  options: Partial<SurveysPendingOptions> = {},
): SurveysPendingOptions {
  const chosen = { ...SURVEYS_PENDING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
