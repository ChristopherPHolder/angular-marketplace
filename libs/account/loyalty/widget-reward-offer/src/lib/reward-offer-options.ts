/** What a market can choose about this widget. */
export interface RewardOfferOptions {
  readonly title: string;
  /** The id of a reward. Without it, the one that is closest. */
  readonly reward: string;
}

export const REWARD_OFFER_DEFAULTS: RewardOfferOptions = {
  title: 'Within reach',
  reward: '',
};

/** Fills the gaps. */
export function readRewardOfferOptions(
  options: Partial<RewardOfferOptions> = {},
): RewardOfferOptions {
  return { ...REWARD_OFFER_DEFAULTS, ...options };
}
