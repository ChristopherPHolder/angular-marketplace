// @vitest-environment node
import { Context, Effect } from 'effect';
import { TestClock } from 'effect/testing';
import { it } from '@effect/vitest';
import { Forbidden } from '@marketplace/server/http';
import {
  OpenMarket,
  ChangeChecks,
  EntityChange,
  EntityChanges,
  MOST_IN_A_ROW,
} from '@marketplace/server/open-market';
import { createMarketServer } from '@marketplace/server/testing';
import { entityRoutes } from './entity-routes';

describe(EntityChanges, () => {
  const change = {
    kind: 'order',
    market: { name: 'sneakers' } as OpenMarket,
  } as EntityChange;

  it.effect('tells the others when one of them fails', () =>
    Effect.gen(function* () {
      const { announce, listen } = yield* EntityChanges;
      const heard: string[] = [];
      yield* listen(() => Effect.die(new Error('Broken')));
      yield* listen(({ kind }) => Effect.sync(() => void heard.push(kind)));

      yield* announce(change);
      yield* TestClock.adjust('1 second');

      expect(heard).toEqual(['order']);
    }).pipe(Effect.provide(EntityChanges.layer)),
  );

  it.effect('stops when changes lead to each other forever', () =>
    Effect.gen(function* () {
      const { announce, listen } = yield* EntityChanges;
      let count = 0;
      yield* listen((one) => {
        count++;
        return announce(one);
      });

      yield* announce(change);
      yield* Effect.repeat(Effect.yieldNow, { times: 100 });

      expect(count).toBe(MOST_IN_A_ROW);
    }).pipe(Effect.provide(EntityChanges.layer)),
  );

  it.effect('tells what led to a change, for whoever counts it', () =>
    Effect.gen(function* () {
      const { announce, listen } = yield* EntityChanges;
      const Reason = Context.Reference('Reason', { defaultValue: () => '' });
      const heard: string[] = [];
      yield* listen(() => Effect.map(Reason, (one) => void heard.push(one)));

      yield* Effect.provideService(announce(change), Reason, 'A workflow');
      yield* TestClock.adjust('1 second');

      expect(heard).toEqual(['A workflow']);
    }).pipe(Effect.provide(EntityChanges.layer)),
  );
});

describe(ChangeChecks, () => {
  const COLLECTIONS = '/api/markets/sneakers/collections';
  const SHOES = { id: 'demo:1', name: 'Shoes' };
  const notToday = () => new Forbidden({ message: 'Not today' });

  it('refuses what a page asks for, and stores nothing', async () => {
    const { editor, stored } = await setUp(({ add }) =>
      add('collection', notToday),
    );

    const made = await editor.post(COLLECTIONS, { name: 'Boots' });
    const changed = await editor.put(`${COLLECTIONS}/demo:1`, {
      name: 'Boots',
    });
    const removed = await editor.delete(`${COLLECTIONS}/demo:1`);

    expect([made, changed, removed].map((one) => one.statusCode)).toEqual([
      403, 403, 403,
    ]);
    expect(changed.json()).toMatchObject({ message: 'Not today' });
    expect(await stored()).toEqual([SHOES]);
  });

  it('adds what comes with a change, and leaves other kinds alone', async () => {
    const { editor } = await setUp(({ add }) =>
      Effect.all([
        add('collection', ({ changes, visitor }) =>
          Effect.succeed({ ...changes, by: visitor.user?.name }),
        ),
        add('collection', () => Effect.void),
        add('order', notToday),
      ]),
    );

    const changed = await editor.put(`${COLLECTIONS}/demo:1`, {
      name: 'Boots',
    });

    expect(changed.json()).toMatchObject({ name: 'Boots', by: 'Lena' });
  });

  async function setUp(
    add: (checks: ChangeChecks['Service']) => Effect.Effect<unknown>,
  ) {
    const server = await createMarketServer(entityRoutes, {
      items: { collection: [SHOES] },
    });
    await server.run(ChangeChecks.use(add));
    const { data } = await server.market();
    return {
      editor: await server.signedIn('lena'),
      stored: () => server.run(data.all('collection')),
    };
  }
});
