import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { SupplierDraft } from '@marketplace/entities/supplier/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoSupplierSource } from './create-demo-supplier-source';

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
const draft: SupplierDraft = {
  name: 'Pellworth Ropes',
  contactName: 'Nell Marsh',
  email: 'nell@ropes.invalid',
  street: '3 Ferry Quay',
  city: 'Port Alder',
  country: 'ES',
  goods: ['Ropes'],
  minimumOrder: { amount: 50, currency: 'EUR' },
  deliveryDays: 5,
  paymentDays: 30,
};

describe(createDemoSupplierSource, () => {
  it('has suppliers from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(5);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const found = await setup().find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('keeps a new one and fills in the rest', async () => {
    const source = setup();

    const made = await source.create(draft);

    expect(made).toMatchObject({
      status: 'proposed',
      number: 'L-725',
      onTime: 100,
    });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoSupplierSource(harbour, connection);
    const elsewhere = createDemoSupplierSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { name: 'Pellworth Ropes again' });

    expect(await here.find([id])).toMatchObject([
      { name: 'Pellworth Ropes again' },
    ]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(source.change(id, { status: 'paused' })).rejects.toMatchObject(
      { status: 409 },
    );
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
  return createDemoSupplierSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
