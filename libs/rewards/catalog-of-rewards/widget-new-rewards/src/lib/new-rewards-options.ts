/** What a market can choose about this widget. */
export interface NewRewardsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEW_REWARDS_DEFAULTS: NewRewardsOptions = {
  title: 'New rewards',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNewRewardsOptions(
  options: Partial<NewRewardsOptions> = {},
): NewRewardsOptions {
  const chosen = { ...NEW_REWARDS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
