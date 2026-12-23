/** What a market can choose about this widget. */
export interface DisputesOpenOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DISPUTES_OPEN_DEFAULTS: DisputesOpenOptions = {
  title: 'Disputed bookings',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDisputesOpenOptions(
  options: Partial<DisputesOpenOptions> = {},
): DisputesOpenOptions {
  const chosen = { ...DISPUTES_OPEN_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
