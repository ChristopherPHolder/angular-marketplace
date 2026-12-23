/** What a market can choose about this widget. */
export interface SurveyOptions {
  readonly title: string;
  readonly text: string;
  readonly submit: string;
  readonly thanks: string;
}

export const SURVEY_DEFAULTS: SurveyOptions = {
  title: 'Tell us what you think',
  text: 'Four short questions. Nobody is named in what we read.',
  submit: 'Send answers',
  thanks: 'Thank you for telling us',
};

/** Fills the gaps. */
export function readSurveyOptions(
  options: Partial<SurveyOptions> = {},
): SurveyOptions {
  return { ...SURVEY_DEFAULTS, ...options };
}
