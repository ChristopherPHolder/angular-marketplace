import type { Release } from './release';

/** Why it can't be like this. */
export function releaseProblem({
  status,
  rolledOut,
}: Pick<Release, 'status' | 'rolledOut'>): string | undefined {
  return status === 'live' && rolledOut < 100
    ? 'Roll it out to everybody first'
    : undefined;
}
