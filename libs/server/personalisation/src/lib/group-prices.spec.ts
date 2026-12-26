// @vitest-environment node
import { Effect, Layer } from 'effect';
import { it } from '@effect/vitest';
import type { ChangeWish } from '@marketplace/server/open-market';
import { KeptData } from '@marketplace/server/storage';
import { groupPriceCheck } from './group-prices';
import { PersonalBook } from './personal-book';

const book = PersonalBook.layer.pipe(Layer.provide(KeptData.layerMemory));
const line = { listingId: 'demo:1', quantity: 2, price: euros(100) };

describe('groupPriceCheck', () => {
  it.effect('takes the buyer’s group price off a new order', () =>
    Effect.gen(function* () {
      const answer = yield* ask('demo:2', { buyerId: 'demo:2', lines: [line] });

      expect(answer).toMatchObject({ lines: [{ price: euros(95) }] });
    }).pipe(Effect.provide(book)),
  );

  it.effect('leaves alone what isn’t for them', () =>
    Effect.gen(function* () {
      const draft = { buyerId: 'demo:2', lines: [line] };

      expect(
        yield* ask('demo:1', { ...draft, buyerId: 'demo:1' }),
      ).toBeUndefined();
      expect(
        yield* ask('demo:2', { ...draft, buyerId: 'demo:9' }),
      ).toBeUndefined();
      expect(yield* ask(undefined, draft)).toBeUndefined();
    }).pipe(Effect.provide(book)),
  );

  function ask(userId: string | undefined, changes: Record<string, unknown>) {
    return Effect.flatMap(groupPriceCheck, (check) =>
      check({
        market: { name: 'sneakers' },
        kind: 'order',
        changes,
        visitor: userId ? { user: { id: userId } } : {},
      } as unknown as ChangeWish),
    );
  }
});

function euros(amount: number) {
  return { amount, currency: 'EUR' };
}
