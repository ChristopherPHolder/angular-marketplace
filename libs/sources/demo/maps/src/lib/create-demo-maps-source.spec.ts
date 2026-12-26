import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { sellerMother } from '@marketplace/entities/seller/testing';
import {
  Seeds,
  createDemoConnection,
} from '@marketplace/sources/demo/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoMapsSource } from './create-demo-maps-source';

const request = { market: 'harbour', language: 'en' };
const eastmere = { latitude: 44.12, longitude: -30.21 };

describe(createDemoMapsSource, () => {
  it.effect('finds a city, which is more than a point', () =>
    Effect.gen(function* () {
      const [city] = yield* setup().findPlaces({ ...request, text: 'eastm' });

      expect(city).toMatchObject({
        label: 'Eastmere, AT',
        coordinates: eastmere,
        bounds: { north: expect.any(Number) },
      });
    }),
  );

  it.effect('finds the same street in every city, the closest first', () =>
    Effect.gen(function* () {
      const found = yield* setup().findPlaces({
        ...request,
        text: 'mill lane',
        near: eastmere,
      });

      expect(found).toHaveLength(8);
      expect(found[0].label).toContain('Eastmere');
    }),
  );

  it.effect(
    'knows streets by the name they have in the market, whoever asks',
    () =>
      Effect.gen(function* () {
        const source = setup({ market: 'hafen', language: 'de' });

        const [found] = yield* source.findPlaces({
          ...request,
          market: 'hafen',
          text: 'alter markt',
          near: eastmere,
        });

        expect(found.label).toBe('Alter Markt, 1020 Eastmere');
      }),
  );

  it.effect('has no answer for a place that does not exist', () =>
    Effect.gen(function* () {
      expect(
        yield* setup().findPlaces({ ...request, text: 'Atlantis' }),
      ).toEqual([]);
    }),
  );

  it.effect(
    'names a point after the street next to it, but not out at sea',
    () =>
      Effect.gen(function* () {
        const source = setup();

        const place = yield* source.nameOf({
          ...request,
          coordinates: eastmere,
        });

        expect(place?.label).toMatch(/, 1020 Eastmere$/);
        expect(
          yield* source.nameOf({
            ...request,
            coordinates: { latitude: 0, longitude: 0 },
          }),
        ).toBeUndefined();
      }),
  );

  it.effect(
    'draws streets up close, and only water and cities from far away',
    () =>
      Effect.gen(function* () {
        const source = setup();
        const close = {
          north: 44.15,
          south: 44.09,
          east: -30.15,
          west: -30.27,
        };
        const far = { north: 46, south: 42, east: -28, west: -33 };

        const streets = yield* source.shapesIn({
          market: 'harbour',
          bounds: close,
        });
        const cities = yield* source.shapesIn({
          market: 'harbour',
          bounds: far,
        });

        expect(streets.filter(({ kind }) => kind === 'road')).toHaveLength(12);
        expect(new Set(cities.map(({ kind }) => kind))).toEqual(
          new Set(['district', 'water']),
        );
      }),
  );
});

describe('with things of its own', () => {
  const paz = { latitude: 24.14, longitude: -110.31 };
  const own = {
    listing: listingMother.list(1, {
      sellerId: 'demo:1',
      categoryId: 'demo:1',
      location: { city: 'Loreto', country: 'MX', coordinates: paz },
    }),
    seller: sellerMother.list(1),
    category: [{ id: 'demo:1', name: 'Boats', type: 'boat' }],
  };
  const towns = [
    { id: 'town:paz', label: 'La Paz, MX', coordinates: paz },
    {
      id: 'town:cancun',
      label: 'Cancún, MX',
      coordinates: { latitude: 21.16, longitude: -86.85 },
    },
  ];

  it.effect('knows the towns the market brought, and no made-up ones', () =>
    Effect.gen(function* () {
      const source = setup(undefined, { kinds: own, towns });

      expect(
        yield* source.findPlaces({ ...request, text: 'cancun' }),
      ).toMatchObject([{ label: 'Cancún, MX' }]);
      expect(yield* source.findPlaces({ ...request, text: 'eastm' })).toEqual(
        [],
      );
      expect(
        yield* source.nameOf({ ...request, coordinates: paz }),
      ).toMatchObject({ label: 'La Paz, MX' });
    }),
  );

  it.effect('knows where the listings are when it brought no towns', () =>
    Effect.gen(function* () {
      const source = setup(undefined, { kinds: own });

      expect(
        yield* source.findPlaces({ ...request, text: 'loreto' }),
      ).toMatchObject([{ label: 'Loreto, MX' }]);
    }),
  );
});

function setup(market = { market: 'harbour', language: 'en' }, seeds?: Seeds) {
  return createDemoMapsSource(
    mergeConfiguration(market),
    createDemoConnection({
      firstDay: fixedClock().now(),
      seedsOf: () => seeds,
    }),
  );
}
