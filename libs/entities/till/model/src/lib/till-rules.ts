import type { Till } from './till';

/** Too much is positive, missing money is negative. Nothing while nobody counted. */
export function tillDifference({
  expected,
  counted,
}: Pick<Till, 'expected' | 'counted'>): number | undefined {
  return counted
    ? Math.round((counted.amount - expected.amount) * 100) / 100
    : undefined;
}

export function tillProblem({
  status,
  userId,
}: Pick<Till, 'status' | 'userId'>): string | undefined {
  return status === 'open' && !userId ? 'Say who is at the till' : undefined;
}
