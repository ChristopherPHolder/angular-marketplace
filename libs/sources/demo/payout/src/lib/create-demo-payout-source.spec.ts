import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { PayoutDraft } from '@marketplace/entities/payout/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoPayoutSource } from './create-demo-payout-source';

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
const draft: PayoutDraft = {
  sellerId: 'demo:1',
  gross: { amount: 100, currency: 'EUR' },
  accountText: 'Account ending in 0101',
  speed: 'standard',
  from: '2026-02-01T00:00:00Z',
  to: '2026-02-28T00:00:00Z',
};

describe(createDemoPayoutSource, () => {
  it('has payouts from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(60);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [item.sellerName]);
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
      status: 'scheduled',
      sellerName: 'Harbour Supply',
      fees: { amount: 6, currency: 'EUR' },
      amount: { amount: 94, currency: 'EUR' },
    });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoPayoutSource(harbour, connection);
    const elsewhere = createDemoPayoutSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { accountText: 'Account ending in 0101 again' });

    expect(await here.find([id])).toMatchObject([
      { accountText: 'Account ending in 0101 again' },
    ]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(source.change(id, { status: 'paid' })).rejects.toMatchObject({
      status: 409,
    });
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
  return createDemoPayoutSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
