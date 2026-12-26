import type { RateCard } from './rate-card';

/** Why it can't be like this. */
export function rateCardProblem({
  base,
}: Pick<RateCard, 'base'>): string | undefined {
  return base.amount <= 0 ? 'A parcel costs something' : undefined;
}
