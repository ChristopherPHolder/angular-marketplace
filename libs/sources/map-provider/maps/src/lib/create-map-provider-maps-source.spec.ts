import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createMapProviderConnection } from '@marketplace/sources/map-provider/connection';
import { createMapProviderMapsSource } from './create-map-provider-maps-source';
import { toMapShape } from './to-map-shape';

const request = { market: 'harbour', language: 'en' };
const eastmere = { latitude: 44.12, longitude: -30.21 };

describe(createMapProviderMapsSource, () => {
  it('finds a city, which is more than a point', async () => {
    const [city] = await setup().findPlaces({ ...request, text: ' eastm' });

    expect(city).toMatchObject({
      id: 'map-provider:place.Eastmere',
      label: 'Eastmere, AT',
      coordinates: eastmere,
    });
    expect(city.bounds?.north).toBeCloseTo(44.17);
    expect(city.bounds?.west).toBeCloseTo(-30.28);
  });

  it('finds the same street in every city, the closest first', async () => {
    const found = await setup().findPlaces({
      ...request,
      text: 'mill lane',
      near: eastmere,
    });

    expect(found).toHaveLength(8);
    expect(found[0].label).toBe('Mill Lane, 1020 Eastmere');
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
    expect(await setup().findPlaces({ ...request, text: ' ' })).toEqual([]);
  });

  it('names a point after the street next to it, but not out at sea', async () => {
    const source = setup();

    const place = await source.nameOf({ ...request, coordinates: eastmere });

    expect(place).toMatchObject({
      label: expect.stringMatching(/, 1020 Eastmere$/),
      coordinates: eastmere,
    });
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

describe(toMapShape, () => {
  it('turns positions around, and opens the line around an area', () => {
    const corners = [
      [-30, 44],
      [-29, 44],
      [-29, 45],
      [-30, 44],
    ] as const;

    const shape = toMapShape({
      type: 'Feature',
      geometry: { type: 'Polygon', coordinates: [corners] },
      properties: { class: 'green', name: 'Lantern Park' },
    });

    expect(shape).toEqual({
      kind: 'park',
      name: 'Lantern Park',
      points: [
        { latitude: 44, longitude: -30 },
        { latitude: 44, longitude: -29 },
        { latitude: 45, longitude: -29 },
      ],
    });
  });
});

function setup(market = { market: 'harbour', language: 'en' }) {
  return createMapProviderMapsSource(
    mergeConfiguration(market),
    createMapProviderConnection(),
  );
}
