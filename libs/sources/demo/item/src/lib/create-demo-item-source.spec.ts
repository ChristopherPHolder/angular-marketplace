import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { ItemDraft } from '@marketplace/entities/item/model';
import { itemProblem } from '@marketplace/entities/item/model';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoItemSource } from './create-demo-item-source';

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
const draft: ItemDraft = {
  name: 'Pier lantern',
  number: 'N-9001',
  kind: 'single',
  categoryId: 'demo:1',
  pictures: [],
  price: { amount: 40, currency: 'EUR' },
};

describe(createDemoItemSource, () => {
  it.effect('is more complete with every detail', () =>
    Effect.gen(function* () {
      const source = setup();
      const { id } = yield* source.create(draft);

      const after = yield* source.change(id, {
        brand: 'Velmora',
        description: 'It glows.',
      });

      expect(after).toMatchObject({
        completeness: 40,
        missing: ['A picture', 'A barcode', 'The weight'],
      });
      expect(
        yield* Effect.flip(source.change(id, { barcode: '123' })),
      ).toMatchObject({
        _tag: 'Conflict',
      });
    }),
  );

  it.effect('has nothing in it that breaks a rule', () =>
    Effect.gen(function* () {
      const { items } = yield* setup().list({ pageSize: 200 });

      expect(items.map(itemProblem).filter(Boolean)).toEqual([]);
    }),
  );
});

function setup() {
  return createDemoItemSource(
    harbour,
    createDemoConnection({ firstDay: fixedClock().now() }),
  );
}
