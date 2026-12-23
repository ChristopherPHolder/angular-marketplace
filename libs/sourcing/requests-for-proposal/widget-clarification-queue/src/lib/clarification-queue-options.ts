/** What a market can choose about this widget. */
export interface ClarificationQueueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CLARIFICATION_QUEUE_DEFAULTS: ClarificationQueueOptions = {
  title: 'Questions to clear',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readClarificationQueueOptions(
  options: Partial<ClarificationQueueOptions> = {},
): ClarificationQueueOptions {
  const chosen = { ...CLARIFICATION_QUEUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
