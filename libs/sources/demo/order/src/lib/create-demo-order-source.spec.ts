import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { OrderDraft } from '@marketplace/entities/order/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoOrderSource } from './create-demo-order-source';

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
const draft: OrderDraft = {
  buyerId: 'demo:1',
  sellerId: 'demo:1',
  lines: [
    {
      listingId: 'demo:4',
      listingName: '',
      quantity: 2,
      price: { amount: 30, currency: 'EUR' },
    },
  ],
  addressId: 'demo:1',
  deliveryMode: 'parcel',
};

describe(createDemoOrderSource, () => {
  it('has orders from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(60);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [
      item.buyerName,
      item.sellerName,
      item.addressName,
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
      status: 'placed',
      buyerName: 'Ada Field',
      sellerName: 'Harbour Supply',
      total: { amount: 65.9, currency: 'EUR' },
      tax: { amount: 10.98, currency: 'EUR' },
    });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(
      source.change(id, { status: 'preparing' }),
    ).rejects.toMatchObject({ status: 409 });
  });

  it('forgets what was removed', async () => {
    const source = setup();

    await source.remove('demo:1');

    await expect(source.remove('demo:1')).rejects.toMatchObject({
      status: 404,
    });
  });
});

function setup() {
  return createDemoOrderSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
