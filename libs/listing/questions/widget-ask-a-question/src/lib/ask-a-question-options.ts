/** What a market can choose about this widget. */
export interface AskAQuestionOptions {
  readonly title: string;
  readonly text: string;
  readonly submit: string;
  readonly thanks: string;
}

export const ASK_AQUESTION_DEFAULTS: AskAQuestionOptions = {
  title: 'Ask the seller',
  text: 'Questions and answers are public, so they help the next person too. Don’t write down phone numbers or addresses.',
  submit: 'Send question',
  thanks: 'Your question is on its way',
};

/** Fills the gaps. */
export function readAskAQuestionOptions(
  options: Partial<AskAQuestionOptions> = {},
): AskAQuestionOptions {
  return { ...ASK_AQUESTION_DEFAULTS, ...options };
}
