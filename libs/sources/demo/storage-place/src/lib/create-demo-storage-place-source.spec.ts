import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import { storagePlaceProblem } from '@marketplace/entities/storage-place/model';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoStoragePlaceSource } from './create-demo-storage-place-source';

const harbour = mergeConfiguration({
  market: 'harbour',
  name: 'Harbour',
  catalog: {
    bicycle: {
      label: 'Bicycle',
      attributes: [
        { name: 'gears', label: 'Gears', type: 'number', required: true },
        {
          name: 'frame',
          label: 'Frame',
          type: 'single-choice',
          options: ['Steel', 'Aluminium', 'Carbon'],
        },
      ],
    },
  },
});

describe(createDemoStoragePlaceSource, () => {
  it('knows how much is in each', async () => {
    const { world } = createDemoConnection({ now: fixedClock().now }).market(
      harbour,
    );
    const { items } = await setup().list({ pageSize: 200 });

    const inAll = world.company.stock.reduce(
      (sum, { quantity }) => sum + quantity,
      0,
    );
    expect(items.reduce((sum, { used }) => sum + used, 0)).toBe(inAll);
    expect(items.map(storagePlaceProblem).filter(Boolean)).toEqual([]);
  });
});

function setup() {
  return createDemoStoragePlaceSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
