/** What a market can choose about this widget. */
export interface ErrorsInRulesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ERRORS_IN_RULES_DEFAULTS: ErrorsInRulesOptions = {
  title: 'Rules that failed',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readErrorsInRulesOptions(
  options: Partial<ErrorsInRulesOptions> = {},
): ErrorsInRulesOptions {
  const chosen = { ...ERRORS_IN_RULES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
