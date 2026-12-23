/** What a market can choose about this widget. */
export interface FeedbackPromptOptions {
  readonly title: string;
  readonly text: string;
  readonly submit: string;
  readonly thanks: string;
}

export const FEEDBACK_PROMPT_DEFAULTS: FeedbackPromptOptions = {
  title: 'Tell us what you think',
  text: 'Two minutes of yours make this market better.',
  submit: 'Send',
  thanks: 'Thank you for telling us',
};

/** Fills the gaps. */
export function readFeedbackPromptOptions(
  options: Partial<FeedbackPromptOptions> = {},
): FeedbackPromptOptions {
  return { ...FEEDBACK_PROMPT_DEFAULTS, ...options };
}
