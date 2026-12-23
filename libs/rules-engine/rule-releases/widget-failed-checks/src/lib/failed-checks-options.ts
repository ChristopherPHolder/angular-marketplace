/** What a market can choose about this widget. */
export interface FailedChecksOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FAILED_CHECKS_DEFAULTS: FailedChecksOptions = {
  title: 'Releases by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFailedChecksOptions(
  options: Partial<FailedChecksOptions> = {},
): FailedChecksOptions {
  const chosen = { ...FAILED_CHECKS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
