import type { Reward } from './reward';
import type { RewardStatus } from './reward-options';

/** What to call one, in a list or a page title. */
export function rewardTitle(reward: Reward): string {
  return reward.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<RewardStatus, readonly RewardStatus[]>> = {
  draft: ['offered'],
  offered: ['paused', 'gone'],
  paused: ['offered', 'gone'],
  gone: [],
};

const OPEN: readonly RewardStatus[] = ['draft', 'paused'];

export function nextRewardStatuses({
  status,
}: Pick<Reward, 'status'>): readonly RewardStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canRewardBecome(
  { status }: Pick<Reward, 'status'>,
  next: RewardStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isRewardOpen({ status }: Pick<Reward, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function rewardProblem({
  status,
  stock,
}: Pick<Reward, 'status' | 'stock'>): string | undefined {
  return status === 'offered' && stock < 1
    ? 'There is none left to offer'
    : undefined;
}
