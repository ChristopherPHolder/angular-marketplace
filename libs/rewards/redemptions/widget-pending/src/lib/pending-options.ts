/** What a market can choose about this widget. */
export interface PendingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PENDING_DEFAULTS: PendingOptions = {
  title: 'Redemptions to fulfil',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPendingOptions(
  options: Partial<PendingOptions> = {},
): PendingOptions {
  const chosen = { ...PENDING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
