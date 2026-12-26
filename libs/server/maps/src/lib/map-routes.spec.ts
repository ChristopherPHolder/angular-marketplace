// @vitest-environment node
import { Effect } from 'effect';
import { MapSource } from '@marketplace/core/maps/contract';
import { createMarketServer } from '@marketplace/server/testing';
import { mapRoutes } from './map-routes';

const HARBOUR = {
  id: 'harbour',
  label: 'Harbour Street 1',
  coordinates: { latitude: 40.1, longitude: -30.2 },
};

describe('mapRoutes', () => {
  it('finds places close to somebody', async () => {
    const { visitor, map } = await setUp();

    const found = await visitor.get(
      '/api/maps/places?text=harbour&near=40,-30',
    );

    expect(found.json()).toEqual([HARBOUR]);
    expect(map.findPlaces).toHaveBeenCalledWith({
      market: 'sneakers',
      language: 'en',
      text: 'harbour',
      near: { latitude: 40, longitude: -30 },
    });
  });

  it('waits for three letters', async () => {
    const { visitor, map } = await setUp();

    expect((await visitor.get('/api/maps/places?text=ha')).json()).toEqual([]);
    expect(map.findPlaces).not.toHaveBeenCalled();
  });

  it('knows the name of a point, or that it has none', async () => {
    const { visitor } = await setUp();

    const known = await visitor.get('/api/maps/name?at=40.1,-30.2');
    const sea = await visitor.get('/api/maps/name?at=0,0');

    expect([known.json(), sea.json()]).toEqual([HARBOUR, null]);
  });

  it('gives the shapes within some bounds', async () => {
    const { visitor, map } = await setUp();

    await visitor.get('/api/maps/shapes?bounds=39,-31,41,-29');

    expect(map.shapesIn).toHaveBeenCalledWith({
      market: 'sneakers',
      bounds: { south: 39, west: -31, north: 41, east: -29 },
    });
  });

  it.each(['name?at=here', 'shapes?bounds=1,2,3', 'places'])(
    'refuses %s',
    async (path) => {
      const { visitor } = await setUp();

      expect((await visitor.get(`/api/maps/${path}`)).statusCode).toBe(400);
    },
  );

  async function setUp() {
    const map = {
      findPlaces: vi.fn<MapSource['findPlaces']>(() =>
        Effect.succeed([HARBOUR]),
      ),
      nameOf: vi.fn<MapSource['nameOf']>(({ coordinates }) =>
        Effect.succeed(coordinates.latitude === 40.1 ? HARBOUR : undefined),
      ),
      shapesIn: vi.fn<MapSource['shapesIn']>(() => Effect.succeed([])),
    };
    const server = await createMarketServer(mapRoutes, {
      services: { maps: map },
    });
    return { visitor: server.visitor(), map };
  }
});
