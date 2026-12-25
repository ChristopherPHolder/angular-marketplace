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
