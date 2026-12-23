// @vitest-environment node
import type { ChangeWish } from '@marketplace/server/entities';
import { groupPriceCheck } from './group-prices';
import { PersonalBook } from './personal-book';

const line = { listingId: 'demo:1', quantity: 2, price: euros(100) };

describe(groupPriceCheck, () => {
  it('takes the buyer’s group price off a new order', async () => {
    const answer = await ask('demo:2', { buyerId: 'demo:2', lines: [line] });

    expect(answer).toMatchObject({ lines: [{ price: euros(95) }] });
  });

  it('leaves alone what isn’t for them', async () => {
    const draft = { buyerId: 'demo:2', lines: [line] };

    expect(
      await ask('demo:1', { ...draft, buyerId: 'demo:1' }),
    ).toBeUndefined();
    expect(
      await ask('demo:2', { ...draft, buyerId: 'demo:9' }),
    ).toBeUndefined();
    expect(await ask(undefined, draft)).toBeUndefined();
  });

  function ask(userId: string | undefined, changes: Record<string, unknown>) {
    return groupPriceCheck(new PersonalBook())({
      market: { configuration: { market: 'sneakers' } },
      kind: 'order',
      changes,
      visitor: userId ? { user: { id: userId } } : {},
    } as unknown as ChangeWish);
  }
});

function euros(amount: number) {
  return { amount, currency: 'EUR' };
}
