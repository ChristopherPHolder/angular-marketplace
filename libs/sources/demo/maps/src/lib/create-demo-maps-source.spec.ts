import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { sellerMother } from '@marketplace/entities/seller/testing';
import {
  OwnRecords,
  createDemoConnection,
} from '@marketplace/sources/demo/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoMapsSource } from './create-demo-maps-source';

const request = { market: 'harbour', language: 'en' };
const eastmere = { latitude: 44.12, longitude: -30.21 };

describe(createDemoMapsSource, () => {
  it('finds a city, which is more than a point', async () => {
    const [city] = await setup().findPlaces({ ...request, text: 'eastm' });

    expect(city).toMatchObject({
      label: 'Eastmere, AT',
      coordinates: eastmere,
      bounds: { north: expect.any(Number) },
    });
  });

  it('finds the same street in every city, the closest first', async () => {
    const found = await setup().findPlaces({
      ...request,
      text: 'mill lane',
      near: eastmere,
    });

    expect(found).toHaveLength(8);
    expect(found[0].label).toContain('Eastmere');
  });

  it('knows streets by the name they have in the market, whoever asks', async () => {
    const source = setup({ market: 'hafen', language: 'de' });

    const [found] = await source.findPlaces({
      ...request,
      market: 'hafen',
      text: 'alter markt',
      near: eastmere,
    });

    expect(found.label).toBe('Alter Markt, 1020 Eastmere');
  });

  it('has no answer for a place that does not exist', async () => {
    expect(await setup().findPlaces({ ...request, text: 'Atlantis' })).toEqual(
      [],
    );
  });

  it('names a point after the street next to it, but not out at sea', async () => {
    const source = setup();

    const place = await source.nameOf({ ...request, coordinates: eastmere });

    expect(place?.label).toMatch(/, 1020 Eastmere$/);
    expect(
      await source.nameOf({
        ...request,
        coordinates: { latitude: 0, longitude: 0 },
      }),
    ).toBeUndefined();
  });

  it('draws streets up close, and only water and cities from far away', async () => {
    const source = setup();
    const close = { north: 44.15, south: 44.09, east: -30.15, west: -30.27 };
    const far = { north: 46, south: 42, east: -28, west: -33 };

    const streets = await source.shapesIn({ market: 'harbour', bounds: close });
    const cities = await source.shapesIn({ market: 'harbour', bounds: far });

    expect(streets.filter(({ kind }) => kind === 'road')).toHaveLength(12);
    expect(new Set(cities.map(({ kind }) => kind))).toEqual(
      new Set(['district', 'water']),
    );
  });
});

describe('with things of its own', () => {
  const paz = { latitude: 24.14, longitude: -110.31 };
  const own: OwnRecords = {
    listings: listingMother.list(1, {
      sellerId: 'demo:1',
      categoryId: 'demo:1',
      location: { city: 'Loreto', country: 'MX', coordinates: paz },
    }),
    sellers: sellerMother.list(1),
    categories: [{ id: 'demo:1', name: 'Boats', type: 'boat' }],
  };
  const towns = [
    { id: 'town:paz', label: 'La Paz, MX', coordinates: paz },
    {
      id: 'town:cancun',
      label: 'Cancún, MX',
      coordinates: { latitude: 21.16, longitude: -86.85 },
    },
  ];

  it('knows the towns the market brought, and no made-up ones', async () => {
    const source = setup(undefined, { ...own, towns });

    expect(
      await source.findPlaces({ ...request, text: 'cancun' }),
    ).toMatchObject([{ label: 'Cancún, MX' }]);
    expect(await source.findPlaces({ ...request, text: 'eastm' })).toEqual([]);
    expect(await source.nameOf({ ...request, coordinates: paz })).toMatchObject(
      { label: 'La Paz, MX' },
    );
  });

  it('knows where the listings are when it brought no towns', async () => {
    const source = setup(undefined, own);

    expect(
      await source.findPlaces({ ...request, text: 'loreto' }),
    ).toMatchObject([{ label: 'Loreto, MX' }]);
  });
});

function setup(
  market = { market: 'harbour', language: 'en' },
  own?: OwnRecords,
) {
  return createDemoMapsSource(
    mergeConfiguration(market),
    createDemoConnection({ now: fixedClock().now, recordsOf: () => own }),
  );
}
