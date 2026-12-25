import type { Asset } from './asset';

/** Why it can't be like this. */
export function assetProblem({
  deposit,
  dayRate,
}: Pick<Asset, 'deposit' | 'dayRate'>): string | undefined {
  return deposit.amount < dayRate.amount
    ? 'The deposit covers at least a day'
    : undefined;
}
