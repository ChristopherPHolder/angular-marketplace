import { it } from '@effect/vitest';
import { Effect } from 'effect';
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
  it.effect('never goes below zero', () =>
    Effect.gen(function* () {
      const source = setup();
      const { id } = yield* source.create(draft);

      expect(
        yield* Effect.flip(source.change(id, { quantity: -1 })),
      ).toMatchObject({
        _tag: 'Conflict',
      });

      expect(yield* source.find([id])).toMatchObject([{ quantity: 12 }]);
    }),
  );

  it.effect('has something to reorder, and expects what was ordered', () =>
    Effect.gen(function* () {
      const { world } = createDemoConnection({
        firstDay: fixedClock().now(),
      }).market(harbour);
      const { items } = yield* setup().list({ pageSize: 200 });

      const coming = world.company.purchaseOrders
        .filter(({ status }) => ['ordered', 'partly-received'].includes(status))
        .reduce((sum, order) => sum + openQuantity(order), 0);
      expect(items.reduce((sum, { onOrder }) => sum + onOrder, 0)).toBe(coming);
      expect(items.filter(isRunningLow).length).toBeGreaterThan(5);
      expect(items.map(stockItemProblem).filter(Boolean)).toEqual([]);
    }),
  );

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
    createDemoConnection({ firstDay: fixedClock().now() }),
  );
}
