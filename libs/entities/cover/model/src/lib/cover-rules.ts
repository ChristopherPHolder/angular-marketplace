import type { Cover } from './cover';

/** Why it can't be like this. */
export function coverProblem({
  excess,
  insured,
}: Pick<Cover, 'excess' | 'insured'>): string | undefined {
  return excess.amount > insured.amount
    ? 'The own share is more than what is insured'
    : undefined;
}
