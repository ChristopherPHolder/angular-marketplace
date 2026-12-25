import type { Goal } from './goal';

/** From 0 to 100. */
export function goalProgress({
  current,
  target,
}: Pick<Goal, 'current' | 'target'>): number {
  return target > 0 ? Math.min(100, Math.round((current / target) * 100)) : 0;
}
/** Why it can't be like this. */
export function goalProblem({
  target,
}: Pick<Goal, 'target'>): string | undefined {
  return target <= 0 ? 'Say what to reach' : undefined;
}
