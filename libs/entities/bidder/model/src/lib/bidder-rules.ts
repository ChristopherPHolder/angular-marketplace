import type { Money } from '@marketplace/toolkit/money';
import type { Bidder } from './bidder';

/** Whether they may bid this much. */
export function mayBid(
  { status, limit }: Pick<Bidder, 'status' | 'limit'>,
  amount: Money,
): boolean {
  return status === 'approved' && (!limit || amount.amount <= limit.amount);
}

export function bidderProblem({ limit }: Bidder): string | undefined {
  return limit && limit.amount <= 0
    ? 'A limit has to be more than nothing'
    : undefined;
}
