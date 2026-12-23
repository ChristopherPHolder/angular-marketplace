/** What a market can choose about this widget. */
export interface DecisionTimeOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DECISION_TIME_DEFAULTS: DecisionTimeOptions = {
  title: 'Next decision due',
  link: 'Open the check',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readDecisionTimeOptions(
  options: Partial<DecisionTimeOptions> = {},
): DecisionTimeOptions {
  return { ...DECISION_TIME_DEFAULTS, ...options };
}
