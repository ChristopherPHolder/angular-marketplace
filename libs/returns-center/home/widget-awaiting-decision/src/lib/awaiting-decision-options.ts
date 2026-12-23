/** What a market can choose about this widget. */
export interface AwaitingDecisionOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AWAITING_DECISION_DEFAULTS: AwaitingDecisionOptions = {
  title: 'Awaiting a decision',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAwaitingDecisionOptions(
  options: Partial<AwaitingDecisionOptions> = {},
): AwaitingDecisionOptions {
  const chosen = { ...AWAITING_DECISION_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
