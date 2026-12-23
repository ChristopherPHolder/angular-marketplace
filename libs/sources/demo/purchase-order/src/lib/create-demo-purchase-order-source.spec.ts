import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { PurchaseOrderDraft } from '@marketplace/entities/purchase-order/model';
import { purchaseOrderProblem } from '@marketplace/entities/purchase-order/model';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoPurchaseOrderSource } from './create-demo-purchase-order-source';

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
const draft: PurchaseOrderDraft = {
  supplierId: 'demo:1',
  orderedById: 'demo:3',
  lines: [
    {
      itemId: 'demo:1',
      itemName: '',
      quantity: 5,
      received: 0,
      price: { amount: 30, currency: 'EUR' },
    },
  ],
  note: 'Ring the bell.',
  expectedAt: '2026-03-20T12:00:00Z',
};

describe(createDemoPurchaseOrderSource, () => {
  it('has purchase orders from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(60);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [
      item.supplierName,
      item.orderedByName,
      item.approvedByName,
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
      status: 'draft',
      orderedByName: 'Noor Vale',
      number: 'B-6081',
      total: { amount: 150, currency: 'EUR' },
    });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoPurchaseOrderSource(harbour, connection);
    const elsewhere = createDemoPurchaseOrderSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { note: 'Ring the bell. again' });

    expect(await here.find([id])).toMatchObject([
      { note: 'Ring the bell. again' },
    ]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(
      source.change(id, { status: 'approved' }),
    ).rejects.toMatchObject({ status: 409 });
  });

  it('forgets what was removed', async () => {
    const source = setup();

    await source.remove('demo:1');

    await expect(source.remove('demo:1')).rejects.toMatchObject({
      status: 404,
    });
  });

  it('needs somebody else when it is large', async () => {
    const source = setup();
    const [line] = draft.lines;
    const { id } = await source.create({
      ...draft,
      lines: [{ ...line, quantity: 50 }],
    });
    await source.change(id, { status: 'waiting' });

    await expect(
      source.change(id, { status: 'approved' }),
    ).rejects.toMatchObject({ status: 409 });
    await expect(
      source.change(id, { status: 'approved', approvedById: 'demo:3' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await source.change(id, { status: 'approved', approvedById: 'demo:27' }),
    ).toMatchObject({ status: 'approved' });
  });

  it('only orders items that exist, from who delivers them', async () => {
    const { world } = createDemoConnection({ now: fixedClock().now }).market(
      harbour,
    );
    const { items } = await setup().list({ pageSize: 200 });

    const others = items.flatMap(({ supplierId, lines }) =>
      lines.filter(
        ({ itemId }) =>
          world.company.items.find(({ id }) => id === itemId)?.supplierId !==
          supplierId,
      ),
    );
    expect(others).toEqual([]);
    expect(
      items.map((order) => purchaseOrderProblem(order)).filter(Boolean),
    ).toEqual([]);
  });
});

function setup() {
  return createDemoPurchaseOrderSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
