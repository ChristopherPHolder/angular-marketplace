import { Effect, Fiber } from 'effect';
import { it } from '@effect/vitest';
import { TestClock } from 'effect/testing';
import { SourceFake, Thing } from '@marketplace/core/sources/testing';
import { SourceRegistry } from './source-registry';

const ROUTES = {
  listing: [
    { for: { category: 'used-cars' }, use: 'dealer-feed' },
    { use: 'demo' },
  ],
};

describe(SourceRegistry, () => {
  it('asks the source this market chose', () => {
    const { registry, demo, feed } = createRegistry();

    expect(registry.choose('listing', ROUTES).implementation).toBe(demo);
    expect(
      registry.choose('listing', ROUTES, { category: 'used-cars' })
        .implementation,
    ).toBe(feed);
  });

  it('asks the source something came from, whatever the market chose', () => {
    const { registry, feed } = createRegistry();

    expect(registry.owner('listing', 'dealer-feed:812')).toEqual({
      source: 'dealer-feed',
      id: '812',
      implementation: feed,
    });
  });

  it('says what is missing', () => {
    const { registry } = createRegistry();

    expect(() => registry.choose('payment', ROUTES)).toThrow(
      'This market has no source for payment',
    );
    expect(() => registry.owner('listing', 'gone:1')).toThrow(
      'There is no listing from gone',
    );
  });

  it.effect('loads from several sources and keeps the order', () =>
    Effect.gen(function* () {
      const { load } = createRegistry();

      expect(yield* load('demo:2', 'dealer-feed:812', 'demo:1')).toEqual({
        items: ['Pegasus', 'Van', 'Comet'],
        outdated: [],
        missing: [],
      });
    }),
  );

  it.effect('uses the last known copy of a source that is down', () =>
    Effect.gen(function* () {
      const { load, feed } = createRegistry();
      feed.break();

      expect(yield* load('dealer-feed:812', 'demo:1')).toEqual({
        items: ['Van, yesterday', 'Comet'],
        outdated: ['dealer-feed'],
        missing: [],
      });
    }),
  );

  it.effect('goes on without a source that never answers', () =>
    Effect.gen(function* () {
      const { load, demo } = createRegistry();
      demo.goSilent();

      const loading = yield* Effect.forkChild(
        load('demo:1', 'dealer-feed:812'),
      );
      yield* TestClock.adjust('2 seconds');

      expect(yield* Fiber.join(loading)).toEqual({
        items: ['Van'],
        outdated: [],
        missing: ['demo'],
      });
    }),
  );

  function createRegistry() {
    const demo = new SourceFake('demo', { 1: 'Comet', 2: 'Pegasus' });
    const feed = new SourceFake('dealer-feed', { 812: 'Van' });
    const registry = new SourceRegistry([
      demo.as('listing'),
      feed.as('listing'),
    ]);
    const yesterday = new Map<string, Thing>([
      ['dealer-feed:812', { id: 'dealer-feed:812', name: 'Van, yesterday' }],
    ]);
    const load = (...ids: string[]) =>
      Effect.map(
        registry.loadMany(
          'listing',
          ids,
          (source: SourceFake, own) => source.load(own),
          (id) => yesterday.get(id),
        ),
        ({ items, ...rest }) => ({
          ...rest,
          items: items.map(({ name }) => name),
        }),
      );
    return { registry, demo, feed, load };
  }
});
