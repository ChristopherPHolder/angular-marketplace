/** What a market can choose about this widget. */
export interface ChecksWaitingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CHECKS_WAITING_DEFAULTS: ChecksWaitingOptions = {
  title: 'Checks waiting',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readChecksWaitingOptions(
  options: Partial<ChecksWaitingOptions> = {},
): ChecksWaitingOptions {
  const chosen = { ...CHECKS_WAITING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
