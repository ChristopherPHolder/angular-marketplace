import type { Reward } from './reward';

/** Why it can't be like this. */
export function rewardProblem({
  status,
  stock,
}: Pick<Reward, 'status' | 'stock'>): string | undefined {
  return status === 'offered' && stock < 1
    ? 'There is none left to offer'
    : undefined;
}
