import type { Subscription } from './subscription';

/** Why it can't be like this. */
export function subscriptionProblem({
  quantity,
}: Pick<Subscription, 'quantity'>): string | undefined {
  return quantity < 1 ? 'Take at least one' : undefined;
}
