import { clusterPlaces } from './clusters';
import { MapPlace } from './places';
import {
  boundsOfView,
  offsetOf,
  pixelsPerMeter,
  placeAt,
  scaleOf,
  viewOf,
  zoomBy,
} from './view';

const vienna = { latitude: 48.2082, longitude: 16.3738 };
const berlin = { latitude: 52.52, longitude: 13.405 };
const size = { width: 600, height: 400 };

describe(offsetOf, () => {
  it('finds the way there and back', () => {
    const view = { center: vienna, zoom: 6 };

    const offset = offsetOf(berlin, view);

    expect(offset.x).toBeLessThan(0);
    expect(offset.y).toBeLessThan(0);
    expect(placeAt(offset, view).latitude).toBeCloseTo(52.52);
    expect(placeAt(offset, view).longitude).toBeCloseTo(13.405);
  });

  it('takes the short way over the date line', () => {
    const fiji = { center: { latitude: -18, longitude: 179 }, zoom: 5 };

    const { x } = offsetOf({ latitude: -18, longitude: -179 }, fiji);

    expect(x).toBeCloseTo((2 / 360) * 256 * 32);
  });
});

describe(zoomBy, () => {
  it('keeps the point under the pointer in place', () => {
    const view = { center: vienna, zoom: 8 };
    const pointer = { x: 120, y: -80 };

    const closer = zoomBy(view, 2, pointer);

    expect(offsetOf(placeAt(pointer, view), closer).x).toBeCloseTo(120);
    expect(offsetOf(placeAt(pointer, view), closer).y).toBeCloseTo(-80);
  });
});

describe(viewOf, () => {
  it('shows all places', () => {
    const view = viewOf([vienna, berlin], size);

    if (!view) throw new Error('There are places to show');
    for (const place of [vienna, berlin]) {
      expect(Math.abs(offsetOf(place, view).x)).toBeLessThan(300);
      expect(Math.abs(offsetOf(place, view).y)).toBeLessThan(200);
    }
    expect(boundsOfView(view, size).north).toBeGreaterThan(52.52);
  });

  it('shows the street around a single place', () => {
    expect(viewOf([vienna], size)?.zoom).toBe(15);
    expect(viewOf([], size)).toBeUndefined();
  });
});

describe(scaleOf, () => {
  it('picks a round distance that fits', () => {
    const view = { center: vienna, zoom: 12 };

    expect(scaleOf(view, 100)).toEqual({ value: 2, unit: 'km' });
    expect(2000 * pixelsPerMeter(view)).toBeLessThan(100);
    expect(scaleOf(view, 100, 'imperial')).toEqual({ value: 1, unit: 'mi' });
  });
});

describe(clusterPlaces, () => {
  it('joins what would overlap, until people zoom in', () => {
    const near = { latitude: 48.209, longitude: 16.3745 };
    const places = [vienna, near, berlin].map(placeOn);

    expect(countsAt(6)).toEqual([2, 1]);
    expect(countsAt(17)).toEqual([1, 1, 1]);

    function countsAt(zoom: number) {
      return clusterPlaces(places, { center: vienna, zoom }).map(
        (cluster) => cluster.places.length,
      );
    }
  });

  function placeOn(coordinates: MapPlace['coordinates'], index: number) {
    return { id: `${index}`, label: `Place ${index}`, coordinates };
  }
});
