import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import {
  Seeds,
  createDemoConnection,
} from '@marketplace/sources/demo/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoCategorySource } from './create-demo-category-source';

const market = mergeConfiguration({
  market: 'boats',
  catalog: { boat: { label: 'Boat', attributes: [] } },
});

describe(createDemoCategorySource, () => {
  it.effect('describes those it makes up', () =>
    Effect.gen(function* () {
      const { items } = yield* setup().list();

      expect(items[0].description).toBeTruthy();
    }),
  );

  it.effect(
    'shows all that the market brought, and invents no words about them',
    () =>
      Effect.gen(function* () {
        const category = Array.from({ length: 15 }, (_, index) => ({
          id: `demo:${index + 1}`,
          name: `Boats ${index + 1}`,
          type: 'boat',
        }));

        const { items } = yield* setup({ kinds: { category } }).list();

        expect(items.map(({ name }) => name)).toEqual(
          category.map(({ name }) => name),
        );
        expect(new Set(items.map(({ status }) => status))).toEqual(
          new Set(['visible']),
        );
        expect(items.some(({ description }) => description)).toBe(false);
      }),
  );
});

function setup(seeds?: Seeds) {
  return createDemoCategorySource(
    market,
    createDemoConnection({
      firstDay: fixedClock().now(),
      seedsOf: () => seeds,
    }),
  );
}
