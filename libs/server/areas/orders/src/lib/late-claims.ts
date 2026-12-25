import { Effect } from 'effect';
import type { Claim } from '@marketplace/entities/claim/model';
import type { Item } from '@marketplace/server/http';
import type { AreaMarket } from '@marketplace/server/plugins';

/**
 * A seller has three days to answer. After that we look into it ourselves, so
 * that nobody waits for somebody who never comes back.
 */
export const takeOverLateClaims = Effect.fn('takeOverLateClaims')(function* (
  { data }: AreaMarket,
  now: number,
) {
  const waiting = yield* Effect.forEach(
    ['open', 'waiting-for-seller'],
    (status) => data.all('claim', { filters: { status } }),
    { concurrency: 'unbounded' },
  );
  for (const item of waiting.flat()) {
    const { id, status, answerBy } = item as Item & Claim;
    const isLate = Date.parse(answerBy) < now;
    if (!isLate) continue;
    // It was the seller's turn, also when nobody ever said so.
    if (status === 'open')
      yield* data.change('claim', id, { status: 'waiting-for-seller' }, {});
    yield* data.change('claim', id, { status: 'escalated' }, {});
  }
});
