import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { TestClock } from 'effect/testing';
import { KeptData } from '@marketplace/server/storage';
import { makeOpenHolds } from './open-holds';

const RULES = { most: 4, minutes: 10 };
const openHolds = Effect.provide(
  makeOpenHolds({ name: 'evenings' }),
  KeptData.layerMemory,
);

describe('open holds', () => {
  it.effect('counts what somebody holds for the same evening', () =>
    Effect.gen(function* () {
      const holds = yield* openHolds;
      yield* holds.begin('ada', { eventId: 'demo:1', places: 3 }, RULES);

      expect(
        yield* holds.begin('ada', { eventId: 'demo:1', places: 2 }, RULES),
      ).toBeUndefined();
      expect(
        yield* holds.begin('ada', { eventId: 'demo:2', places: 2 }, RULES),
      ).toBeDefined();
      expect(
        yield* holds.begin('milo', { eventId: 'demo:1', places: 4 }, RULES),
      ).toBeDefined();
    }),
  );

  it.effect('forgets a hold when its time is over', () =>
    Effect.gen(function* () {
      const holds = yield* openHolds;
      yield* holds.begin('ada', { eventId: 'demo:1', places: 4 }, RULES);

      yield* TestClock.adjust('10 minutes');

      expect(
        yield* holds.begin('ada', { eventId: 'demo:1', places: 4 }, RULES),
      ).toBeDefined();
    }),
  );

  it.effect('has room again once a hold is given back', () =>
    Effect.gen(function* () {
      const holds = yield* openHolds;
      const wish = { eventId: 'demo:1', places: 4 };
      const first = yield* holds.begin('ada', wish, RULES);
      if (first) yield* holds.giveCode('ada', first, 'abc');

      yield* holds.endByCode('abc');

      expect(yield* holds.begin('ada', wish, RULES)).toBeDefined();
    }),
  );
});
