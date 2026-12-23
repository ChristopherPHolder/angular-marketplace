import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { StockItemDraft } from '@marketplace/entities/stock-item/model';
import {
  stockItemProblem,
  isRunningLow,
} from '@marketplace/entities/stock-item/model';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoStockItemSource } from './create-demo-stock-item-source';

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
const draft: StockItemDraft = {
  itemId: 'demo:1',
  placeId: 'demo:2',
  quantity: 12,
  reorderAt: 4,
  reorderTo: 20,
  unitCost: { amount: 9, currency: 'EUR' },
  batch: 'B-26-01',
};

describe(createDemoStockItemSource, () => {
  it('has stock from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(60);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [
      item.itemName,
      item.placeName,
      item.storeName,
    ]);
    expect(names.filter((name) => name?.startsWith('demo:'))).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const found = await setup().find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('keeps a new one and fills in the rest', async () => {
    const source = setup();

    const made = await source.create(draft);

    expect(made).toMatchObject({
      status: 'available',
      itemNumber: 'N-1001',
      placeName: 'A-01-2',
      reserved: 0,
    });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoStockItemSource(harbour, connection);
    const elsewhere = createDemoStockItemSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { batch: 'B-26-01 again' });

    expect(await here.find([id])).toMatchObject([{ batch: 'B-26-01 again' }]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(
      source.change(id, { status: 'written-off' }),
    ).rejects.toMatchObject({ status: 409 });
  });

  it('forgets what was removed', async () => {
    const source = setup();

    await source.remove('demo:1');

    await expect(source.remove('demo:1')).rejects.toMatchObject({
      status: 404,
    });
  });

  it('never goes below zero', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(source.change(id, { quantity: -1 })).rejects.toMatchObject({
      status: 409,
    });

    expect(await source.find([id])).toMatchObject([{ quantity: 12 }]);
  });

  it('has something to reorder, and expects what was ordered', async () => {
    const { world } = createDemoConnection({ now: fixedClock().now }).market(
      harbour,
    );
    const { items } = await setup().list({ pageSize: 200 });

    const coming = world.company.purchaseOrders
      .filter(({ status }) => ['ordered', 'partly-received'].includes(status))
      .reduce((sum, order) => sum + openQuantity(order), 0);
    expect(items.reduce((sum, { onOrder }) => sum + onOrder, 0)).toBe(coming);
    expect(items.filter(isRunningLow).length).toBeGreaterThan(5);
    expect(items.map(stockItemProblem).filter(Boolean)).toEqual([]);
  });

  function openQuantity({
    lines,
  }: {
    readonly lines: readonly {
      readonly quantity: number;
      readonly received: number;
    }[];
  }) {
    return lines.reduce(
      (sum, { quantity, received }) => sum + quantity - received,
      0,
    );
  }
});

function setup() {
  return createDemoStockItemSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
