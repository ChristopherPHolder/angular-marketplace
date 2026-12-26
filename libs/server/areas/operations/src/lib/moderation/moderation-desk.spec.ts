import { Effect } from 'effect';
import { TestClock } from 'effect/testing';
import { it } from '@effect/vitest';
import { KeptData } from '@marketplace/server/storage';
import { makeModerationDesk } from './moderation-desk';

const DORA = { id: 'demo:dora', name: 'Dora' };
const HUGO = { id: 'demo:hugo', name: 'Hugo' };

const openDesk = Effect.provide(
  makeModerationDesk({ name: 'sneakers' }),
  KeptData.layerMemory,
);

describe('the desk of those who check listings', () => {
  it.effect('knows who looks at what, one listing each', () =>
    Effect.gen(function* () {
      const desk = yield* openDesk;

      yield* desk.look(DORA, 'demo:1');
      yield* desk.look(HUGO, 'demo:2');
      yield* desk.look(DORA, 'demo:3');

      expect((yield* desk.seenBy(HUGO)).looks).toEqual([
        { listingId: 'demo:3', personName: 'Dora', isMine: false },
        { listingId: 'demo:2', personName: 'Hugo', isMine: true },
      ]);
    }),
  );

  it.effect('forgets people who closed their browser', () =>
    Effect.gen(function* () {
      const desk = yield* openDesk;
      yield* desk.look(DORA, 'demo:1');
      yield* TestClock.adjust('1 minute');
      yield* desk.look(HUGO, 'demo:2');
      yield* TestClock.adjust('1 minute');

      expect((yield* desk.seenBy(HUGO)).looks).toMatchObject([
        { listingId: 'demo:2' },
      ]);
    }),
  );

  it.effect('keeps the latest question about a listing', () =>
    Effect.gen(function* () {
      const desk = yield* openDesk;
      yield* desk.ask(DORA, 'demo:1', 'Is this one real?');
      yield* desk.ask(HUGO, 'demo:1', 'The stitching looks odd');

      expect((yield* desk.seenBy(DORA)).secondLooks).toMatchObject([
        { question: 'The stitching looks odd', isMine: false },
      ]);
    }),
  );
});
