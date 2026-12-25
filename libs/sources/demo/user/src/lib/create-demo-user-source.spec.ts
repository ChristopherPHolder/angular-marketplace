import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { sellerMother } from '@marketplace/entities/seller/testing';
import {
  Seeds,
  createDemoConnection,
} from '@marketplace/sources/demo/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoUserSource } from './create-demo-user-source';

const market = mergeConfiguration({
  market: 'boats',
  catalog: { boat: { label: 'Boat', attributes: [] } },
});

describe(createDemoUserSource, () => {
  it('makes people up where the market brought nothing', async () => {
    const { total } = await setup().list();

    expect(total).toBeGreaterThanOrEqual(60);
  });

  it('knows only who sells and who can be signed in as next to real things', async () => {
    const { items } = await setup({
      kinds: {
        seller: [
          sellerMother.build({
            id: 'demo:7',
            userId: 'demo:1007',
            name: 'The Pier',
          }),
        ],
      },
    }).list();

    expect(items).toHaveLength(4);
    expect(items.at(-1)).toMatchObject({ id: 'demo:1007', name: 'The Pier' });
  });
});

function setup(seeds?: Seeds) {
  return createDemoUserSource(
    market,
    createDemoConnection({ now: fixedClock().now, seedsOf: () => seeds }),
  );
}
