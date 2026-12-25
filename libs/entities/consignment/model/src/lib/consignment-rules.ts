import type { Money } from '@marketplace/toolkit/money';
import type { Consignment } from './consignment';

/** What whoever brought it gets, when it goes for this much. */
export function payoutFor(
  { commission }: Pick<Consignment, 'commission'>,
  hammer: Money,
): Money {
  return {
    ...hammer,
    amount: Math.round(hammer.amount * (100 - commission)) / 100,
  };
}

export function consignmentProblem({
  estimate,
  reserve,
  pieces,
}: Consignment): string | undefined {
  if (pieces < 1) return 'At least one piece';
  if (reserve && reserve.amount > estimate.amount)
    return 'The lowest price is above the estimate';
  return undefined;
}
