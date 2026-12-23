import { LoyaltyReward } from '@marketplace/core/configuration/util';

/** The next one to save for, or the best one when there are enough points for all. */
export function closestReward(
  rewards: readonly LoyaltyReward[],
  balance: number,
): LoyaltyReward | undefined {
  const sorted = [...rewards].sort((one, other) => one.points - other.points);
  return sorted.find(({ points }) => points > balance) ?? sorted.at(-1);
}
