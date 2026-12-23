/** What a market can choose about this widget. */
export interface QuestionOfTheDayOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const QUESTION_OF_THE_DAY_DEFAULTS: QuestionOfTheDayOptions = {
  title: 'Practice today',
  link: 'Open practice today',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readQuestionOfTheDayOptions(
  options: Partial<QuestionOfTheDayOptions> = {},
): QuestionOfTheDayOptions {
  return { ...QUESTION_OF_THE_DAY_DEFAULTS, ...options };
}
