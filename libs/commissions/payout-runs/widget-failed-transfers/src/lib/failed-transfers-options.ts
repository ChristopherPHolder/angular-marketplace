/** What a market can choose about this widget. */
export interface FailedTransfersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FAILED_TRANSFERS_DEFAULTS: FailedTransfersOptions = {
  title: 'Failed transfers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFailedTransfersOptions(
  options: Partial<FailedTransfersOptions> = {},
): FailedTransfersOptions {
  const chosen = { ...FAILED_TRANSFERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
