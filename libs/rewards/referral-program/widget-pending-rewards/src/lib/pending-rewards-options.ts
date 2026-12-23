/** What a market can choose about this widget. */
export interface PendingRewardsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PENDING_REWARDS_DEFAULTS: PendingRewardsOptions = {
  title: 'Rewards not yet paid',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPendingRewardsOptions(
  options: Partial<PendingRewardsOptions> = {},
): PendingRewardsOptions {
  const chosen = { ...PENDING_REWARDS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
