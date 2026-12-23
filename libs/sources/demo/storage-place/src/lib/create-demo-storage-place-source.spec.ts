import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { StoragePlaceDraft } from '@marketplace/entities/storage-place/model';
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
const draft: StoragePlaceDraft = {
  code: 'PIER-1',
  zone: 'bulk',
  capacity: 40,
  column: 3,
  row: 6,
};

describe(createDemoStoragePlaceSource, () => {
  it('has storage places from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(5);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [item.storeName]);
    expect(names.filter((name) => name?.startsWith('demo:'))).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const found = await setup().find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('keeps a new one and fills in the rest', async () => {
    const source = setup();

    const made = await source.create(draft);

    expect(made).toMatchObject({ status: 'open', used: 0 });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoStoragePlaceSource(harbour, connection);
    const elsewhere = createDemoStoragePlaceSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { code: 'PIER-1 again' });

    expect(await here.find([id])).toMatchObject([{ code: 'PIER-1 again' }]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('forgets what was removed', async () => {
    const source = setup();

    await source.remove('demo:1');

    await expect(source.remove('demo:1')).rejects.toMatchObject({
      status: 404,
    });
  });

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
