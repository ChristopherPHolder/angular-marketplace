// @vitest-environment node
import type { DataSource } from '@marketplace/core/api/util';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { markets } from '@marketplace/server/markets';
import type { SeedRecord, Seeds } from '@marketplace/sources/demo/connection';
import { readers } from '../registry/readers';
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

describe(checkSeeds, () => {
  it('lets a market start with records of any kind there is', async () => {
    const all = await everything();
    // Its own people come after those to sign in as.
    const { user: _, ...kinds } = all;

    expect(Object.keys(kinds).length).toBeGreaterThan(90);
    await expect(check({ kinds })).resolves.toBeUndefined();
  });

  it('finds nothing wrong with the markets in this repository', async () => {
    const all = chooseMarkets({ builtIn: markets, folder: 'markets' });

    expect(all.filter(({ seeds }) => seeds)).not.toEqual([]);
    await expect(checkSeeds(all)).resolves.toBeUndefined();
  });

  it('says which record is only half there, and what to look at', async () => {
    const { review, ...kinds } = await some();
    const [{ writtenAt: _, ...half }, ...others] = review;

    await expect(
      check({ kinds: { ...kinds, review: [half, ...others] as SeedRecord[] } }),
    ).rejects.toThrow(`review ${half.id} isn't complete: look at writtenAt`);
  });

  it('says what names something that isn’t there', async () => {
    const { review, ...kinds } = await some();
    const [first] = review;
    const lost = { ...first, listingId: 'demo:9999' };

    await expect(
      check({ kinds: { ...kinds, review: [lost] } }),
    ).rejects.toThrow(
      `review ${first.id} has "listingId": "demo:9999", which doesn't exist`,
    );
  });

  it('refuses the same number twice, and a listing of no known type', async () => {
    const { listing, ...kinds } = await some();
    const [first] = listing;

    const answer = check({
      kinds: { ...kinds, listing: [first, { ...first, type: 'moon' }] },
    });

    await expect(answer).rejects.toThrow(`${first.id} is there twice`);
    await expect(answer).rejects.toThrow('is a "moon", not in the catalog');
  });

  it('refuses favourites that aren’t there', async () => {
    const saved = (listing: string) =>
      new Map([['demo:1', { saved: { listings: [listing], sellers: [] } }]]);
    const kinds = { order: 'empty' } as const;

    await expect(check({ kinds }, saved('demo:1'))).resolves.toBeUndefined();
    await expect(check({ kinds }, saved('demo:9999'))).rejects.toThrow(
      'favourites name the listing demo:9999',
    );
  });

  it('says what can’t be made up without something else', async () => {
    await expect(
      check({ kinds: { listing: 'empty', review: 'made-up' } }),
    ).rejects.toThrow('review: ');
  });
});

const check = (seeds: Seeds, personal?: ChosenMarket['personal']) =>
  checkSeeds([{ ...harbour, seeds, personal }]);

type Item = SeedRecord & Readonly<Record<string, unknown>>;

async function everything(): Promise<Record<string, readonly Item[]>> {
  const open = plannedSources()(configuration).filter(
    ({ source, kind }) => source === 'demo' && kind in readers,
  );
  return Object.fromEntries(
    await Promise.all(
      open.map(async ({ kind, create }) => {
        const source = create() as DataSource<Item, unknown>;
        return [kind, (await source.list({ pageSize: 500 })).items] as const;
      }),
    ),
  );
}

async function some() {
  const { listing, seller, category, review } = await everything();
  return { listing, seller, category, review };
}
