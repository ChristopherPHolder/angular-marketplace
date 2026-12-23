/** What a market can choose about this widget. */
export interface RepeatIssuesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REPEAT_ISSUES_DEFAULTS: RepeatIssuesOptions = {
  title: 'Findings by priority',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRepeatIssuesOptions(
  options: Partial<RepeatIssuesOptions> = {},
): RepeatIssuesOptions {
  const chosen = { ...REPEAT_ISSUES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
