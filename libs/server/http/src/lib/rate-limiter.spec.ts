// @vitest-environment node
import { Effect } from 'effect';
import { TestClock } from 'effect/testing';
import { it } from '@effect/vitest';
import { KeptData } from '@marketplace/server/storage';
import { makeRateLimiter } from './rate-limiter';

describe(makeRateLimiter, () => {
  it.effect('blocks one key after too many, until the period is over', () =>
    Effect.gen(function* () {
      const limiter = yield* makeRateLimiter({
        what: 'guesses',
        most: 2,
        period: '1 second',
      });

      yield* limiter.count('ada');
      expect(yield* limiter.isBlocked('ada')).toBe(false);
      yield* limiter.count('ada');

      expect(yield* limiter.isBlocked('ada')).toBe(true);
      expect(yield* limiter.isBlocked('ben')).toBe(false);
      yield* TestClock.adjust('1 second');
      expect(yield* limiter.isBlocked('ada')).toBe(false);
    }).pipe(Effect.provide(KeptData.layerMemory)),
  );
});
