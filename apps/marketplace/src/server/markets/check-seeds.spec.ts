// @vitest-environment node
import { NodeServices } from '@effect/platform-node';
import { expect, layer } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import type { DataSource } from '@marketplace/core/sources/util';
import { markets } from '@marketplace/server/markets';
import type { SeedRecord, Seeds } from '@marketplace/sources/demo/connection';
import { kinds as allKinds } from '../registry/kinds';
import { checkSeeds } from './check-seeds';
import { type ChosenMarket, chooseMarkets } from './own-markets';
import { plannedSources } from './planned-sources';

const [harbour] = markets.filter(
  ({ configuration: { market } }) => market === 'harbour-lane',
);
const configuration = mergeConfiguration(
  harbour.preset.configuration,
  harbour.configuration,
);

layer(NodeServices.layer)('checkSeeds', (it) => {
  it.effect('lets a market start with records of any kind there is', () =>
    Effect.gen(function* () {
      const all = yield* everything;
      // Its own people come after those to sign in as.
      const { user: _, ...kinds } = all;

      expect(Object.keys(kinds).length).toBeGreaterThan(90);
      yield* check({ kinds });
    }),
  );

  it.effect('finds nothing wrong with the markets in this repository', () =>
    Effect.gen(function* () {
      const all = yield* chooseMarkets({ builtIn: markets, folder: 'markets' });

      expect(all.filter(({ seeds }) => seeds)).not.toEqual([]);
      yield* checkSeeds(all);
    }),
  );

  it.effect('says which record is only half there, and what to look at', () =>
    Effect.gen(function* () {
      const { review, ...kinds } = yield* some;
      const [{ writtenAt: _, ...half }, ...others] = review;

      expect(
        yield* whyNot(
          check({
            kinds: { ...kinds, review: [half, ...others] as SeedRecord[] },
          }),
        ),
      ).toContain(`review ${half.id} isn't complete: look at writtenAt`);
    }),
  );

  it.effect('says what names something that isn’t there', () =>
    Effect.gen(function* () {
      const { review, ...kinds } = yield* some;
      const [first] = review;
      const lost = { ...first, listingId: 'demo:9999' };

      expect(
        yield* whyNot(check({ kinds: { ...kinds, review: [lost] } })),
      ).toContain(
        `review ${first.id} has "listingId": "demo:9999", which doesn't exist`,
      );
    }),
  );

  it.effect(
    'refuses the same number twice, and a listing of no known type',
    () =>
      Effect.gen(function* () {
        const { listing, ...kinds } = yield* some;
        const [first] = listing;

        const why = yield* whyNot(
          check({
            kinds: { ...kinds, listing: [first, { ...first, type: 'moon' }] },
          }),
        );

        expect(why).toContain(`${first.id} is there twice`);
        expect(why).toContain('is a "moon", not in the catalog');
      }),
  );

  it.effect('refuses favourites that aren’t there', () =>
    Effect.gen(function* () {
      const saved = (listing: string) =>
        new Map([['demo:1', { saved: { listings: [listing], sellers: [] } }]]);
      const kinds = { order: 'empty' } as const;

      yield* check({ kinds }, saved('demo:1'));
      expect(yield* whyNot(check({ kinds }, saved('demo:9999')))).toContain(
        'favourites name the listing demo:9999',
      );
    }),
  );

  it.effect('says what can’t be made up without something else', () =>
    Effect.gen(function* () {
      expect(
        yield* whyNot(
          check({ kinds: { listing: 'empty', question: 'made-up' } }),
        ),
      ).toContain('question: ');
    }),
  );
});

const check = (seeds: Seeds, personal?: ChosenMarket['personal']) =>
  checkSeeds([{ ...harbour, seeds, personal }]);

const whyNot = (checked: ReturnType<typeof check>) =>
  Effect.map(Effect.flip(checked), ({ message }) => message);

type Item = SeedRecord & Readonly<Record<string, unknown>>;

const everything = Effect.map(
  Effect.forEach(
    plannedSources()(configuration).filter(
      ({ source, kind }) => source === 'demo' && kind in allKinds,
    ),
    ({ kind, create }) => {
      const source = create() as DataSource<Item, unknown>;
      return Effect.map(
        source.list({ pageSize: 500 }),
        ({ items }) => [kind, items] as const,
      );
    },
  ),
  (all): Record<string, readonly Item[]> => Object.fromEntries(all),
);

const some = Effect.map(
  everything,
  ({ listing, seller, category, review }) => ({
    listing,
    seller,
    category,
    review,
  }),
);
