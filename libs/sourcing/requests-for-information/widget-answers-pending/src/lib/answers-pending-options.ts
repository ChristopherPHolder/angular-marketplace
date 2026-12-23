/** What a market can choose about this widget. */
export interface AnswersPendingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ANSWERS_PENDING_DEFAULTS: AnswersPendingOptions = {
  title: 'Waiting for answers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAnswersPendingOptions(
  options: Partial<AnswersPendingOptions> = {},
): AnswersPendingOptions {
  const chosen = { ...ANSWERS_PENDING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
