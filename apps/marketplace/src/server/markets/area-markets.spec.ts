// @vitest-environment node
import { it } from '@effect/vitest';
import { Effect, Layer, Queue } from 'effect';
import { LiveHub } from '@marketplace/server/live';
import {
  EntityChange,
  ChangeChecks,
  EntityChanges,
  Markets,
} from '@marketplace/server/open-market';
import { Sessions, toSessionUser } from '@marketplace/server/session';
import { KeptData } from '@marketplace/server/storage';
import {
  createAccounts,
  madeUpMarkets,
  memorySources,
  people,
} from '@marketplace/server/testing';
import { makeAreaMarket } from './area-markets';

describe('makeAreaMarket', () => {
  it.effect(
    'writes like a page: in the history and heard by whoever it concerns',
    () =>
      Effect.gen(function* () {
        const { area, market, heard, ben } = yield* setUp;

        const order = yield* area.data.create('order', { note: 'Ring' }, ben);
        yield* area.data.change('order', order.id, { note: 'Knock' }, ben);

        expect(yield* area.data.findOne('order', order.id)).toMatchObject({
          note: 'Knock',
        });
        expect(yield* market.history.of('order', order.id)).toMatchObject([
          {
            kind: 'changed',
            personName: 'Ben',
            changes: [{ field: 'note', from: 'Ring', to: 'Knock' }],
          },
          { kind: 'created', personName: 'Ben' },
        ]);
        expect(heard).toMatchObject([
          { item: { note: 'Ring' }, visitor: { user: { name: 'Ben' } } },
          { item: { note: 'Knock' }, before: { note: 'Ring' } },
        ]);
      }).pipe(Effect.provide(services())),
  );

  it.effect('fails when there is nothing to change', () =>
    Effect.gen(function* () {
      const { area, heard, ben } = yield* setUp;

      const refused = yield* Effect.flip(
        area.data.change('order', 'demo:gone', {}, ben),
      );

      expect(refused).toMatchObject({ _tag: 'NotFound' });
      expect(heard).toEqual([]);
    }).pipe(Effect.provide(services())),
  );

  it.effect('finds people without what their provider gave us to keep', () =>
    Effect.gen(function* () {
      const { area } = yield* setUp;

      expect(yield* area.people.find('demo:ada')).toEqual({
        id: 'demo:ada',
        name: 'Ada',
        permissions: [],
      });
      expect(yield* area.people.find('demo:ben')).toMatchObject({
        sellerId: 'demo:kicks',
        permissions: expect.arrayContaining(['selling.sales.view']),
      });
      expect(yield* area.people.find('demo:gone')).toBeUndefined();
    }).pipe(Effect.provide(services())),
  );

  it.effect('tells people who are here what an area has to say', () =>
    Effect.gen(function* () {
      const { area } = yield* setUp;
      const hub = yield* LiveHub;
      const ada = yield* hub.listen({ personId: 'demo:ada' });

      yield* area.people.tell('demo:ada', { topic: 'test', text: 'Hello' });

      expect(ada && (yield* Queue.take(ada))).toMatchObject({
        message: { topic: 'test', text: 'Hello' },
      });
    }).pipe(Effect.scoped, Effect.provide(services())),
  );

  it.effect('signs people out where they work for this company', () =>
    Effect.gen(function* () {
      const { area } = yield* setUp;
      const sessions = yield* Sessions;
      const { token } = yield* sessions.open(people.ben, 'sneakers');

      yield* area.people.signOut('demo:ben', 'demo:else');
      expect(yield* sessions.find(token)).toBeDefined();
      yield* area.people.signOut('demo:ben', 'demo:kicks');
      expect(yield* sessions.find(token)).toBeUndefined();
    }).pipe(Effect.provide(services())),
  );
});

const setUp = Effect.gen(function* () {
  const [market] = yield* (yield* Markets).all;
  const heard: EntityChange[] = [];
  yield* (yield* EntityChanges).listen(
    (change) => Effect.sync(() => void heard.push(change)),
    { when: 'at-once' },
  );
  const { sellerId } = people.ben;
  return {
    market,
    area: (yield* makeAreaMarket)(market),
    heard,
    ben: { user: toSessionUser(people.ben), sellerId },
  };
});

const services = () =>
  LiveHub.layer.pipe(
    Layer.provideMerge(
      Layer.mergeAll(
        Sessions.layer(),
        EntityChanges.layer,
        ChangeChecks.layer,
        Markets.layer({
          definitions: madeUpMarkets(),
          sourcesFor: memorySources({
            items: { order: [] },
            services: { authentication: createAccounts() },
          }).sourcesFor,
          expandModules: (chosen) => chosen,
        }),
      ),
    ),
    Layer.provide(KeptData.layerMemory),
  );
