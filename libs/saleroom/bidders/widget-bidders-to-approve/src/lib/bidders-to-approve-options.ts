/** What a market can choose about this widget. */
export interface BiddersToApproveOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BIDDERS_TO_APPROVE_DEFAULTS: BiddersToApproveOptions = {
  title: 'Bidders to approve',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBiddersToApproveOptions(
  options: Partial<BiddersToApproveOptions> = {},
): BiddersToApproveOptions {
  const chosen = { ...BIDDERS_TO_APPROVE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
