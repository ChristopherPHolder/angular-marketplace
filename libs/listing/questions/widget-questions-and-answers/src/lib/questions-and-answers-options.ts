/** What a market can choose about this widget. */
export interface QuestionsAndAnswersOptions {
  readonly title: string;
  readonly count: number;
}

export const QUESTIONS_AND_ANSWERS_DEFAULTS: QuestionsAndAnswersOptions = {
  title: 'Questions and answers',
  count: 5,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readQuestionsAndAnswersOptions(
  options: Partial<QuestionsAndAnswersOptions> = {},
): QuestionsAndAnswersOptions {
  const chosen = { ...QUESTIONS_AND_ANSWERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
