/** What a market can choose about this widget. */
export interface ExpertAnswerOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPERT_ANSWER_DEFAULTS: ExpertAnswerOptions = {
  title: 'An expert answers',
  link: 'Ask your own',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readExpertAnswerOptions(
  options: Partial<ExpertAnswerOptions> = {},
): ExpertAnswerOptions {
  return { ...EXPERT_ANSWER_DEFAULTS, ...options };
}
