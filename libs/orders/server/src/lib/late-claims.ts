import type { Claim } from '@marketplace/entities/claim/model';
import type { AreaMarket } from '@marketplace/server/plugins';

/**
 * A seller has three days to answer. After that we look into it ourselves, so
 * that nobody waits for somebody who never comes back.
 */
export async function takeOverLateClaims(
  { data }: AreaMarket,
  now = new Date(),
): Promise<void> {
  const waiting = await Promise.all(
    ['open', 'waiting-for-seller'].map((status) =>
      data.all('claim', { filters: { status } }),
    ),
  );
  const late = (waiting.flat() as unknown as readonly Claim[]).filter(
    ({ answerBy }) => Date.parse(answerBy) < now.getTime(),
  );
  for (const { id, status } of late) {
    // It was the seller's turn, also when nobody ever said so.
    if (status === 'open')
      await data.change('claim', id, { status: 'waiting-for-seller' }, {});
    await data.change('claim', id, { status: 'escalated' }, {});
  }
}
