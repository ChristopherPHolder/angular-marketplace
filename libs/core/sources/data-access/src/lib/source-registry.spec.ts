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

  it('loads from several sources and keeps the order', async () => {
    const { load } = createRegistry();

    expect(await load('demo:2', 'dealer-feed:812', 'demo:1')).toEqual({
      items: ['Pegasus', 'Van', 'Comet'],
      outdated: [],
      missing: [],
    });
  });

  it('uses the last known copy of a source that is down', async () => {
    const { load, feed, reported } = createRegistry();
    feed.break();

    expect(await load('dealer-feed:812', 'demo:1')).toEqual({
      items: ['Van, yesterday', 'Comet'],
      outdated: ['dealer-feed'],
      missing: [],
    });
    expect(reported).toEqual(['listing from dealer-feed']);
  });

  it('goes on without a source that never answers', async () => {
    const { load, demo } = createRegistry();
    demo.goSilent();

    expect(await load('demo:1', 'dealer-feed:812')).toEqual({
      items: ['Van'],
      outdated: [],
      missing: ['demo'],
    });
  });

  function createRegistry() {
    const reported: string[] = [];
    const demo = new SourceFake('demo', { 1: 'Comet', 2: 'Pegasus' });
    const feed = new SourceFake('dealer-feed', { 812: 'Van' });
    const registry = new SourceRegistry(
      [demo.as('listing'), feed.as('listing')],
      { timeout: 20, report: (_, where) => reported.push(where) },
    );
    const yesterday = new Map<string, Thing>([
      ['dealer-feed:812', { id: 'dealer-feed:812', name: 'Van, yesterday' }],
    ]);
    const load = async (...ids: string[]) => {
      const { items, ...rest } = await registry.loadMany(
        'listing',
        ids,
        (source: SourceFake, own) => source.load(own),
        (id) => yesterday.get(id),
      );
      return { ...rest, items: items.map(({ name }) => name) };
    };
    return { registry, demo, feed, load, reported };
  }
});
