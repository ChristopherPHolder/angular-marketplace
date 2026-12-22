import {
  boundsAround,
  boundsOf,
  distanceBetween,
  isWithin,
} from './coordinates';

const vienna = { latitude: 48.2082, longitude: 16.3738 };
const berlin = { latitude: 52.52, longitude: 13.405 };
const suva = { latitude: -18.1416, longitude: 178.4419 };
const apia = { latitude: -13.8333, longitude: -171.7667 };

describe(distanceBetween, () => {
  it('measures in meters', () => {
    expect(distanceBetween(vienna, berlin) / 1000).toBeCloseTo(524, -1);
    expect(distanceBetween(vienna, vienna)).toBe(0);
  });

  it('takes the short way over the date line', () => {
    expect(distanceBetween(suva, apia) / 1000).toBeLessThan(1200);
  });
});

describe(boundsOf, () => {
  it('fits around all places', () => {
    expect(boundsOf([vienna, berlin])).toEqual({
      north: 52.52,
      east: 16.3738,
      south: 48.2082,
      west: 13.405,
    });
    expect(boundsOf([])).toBeUndefined();
  });

  it('does not show the whole earth for two islands at the date line', () => {
    const bounds = boundsOf([apia, suva]);

    expect(bounds).toMatchObject({ west: 178.4419, east: -171.7667 });
  });
});

describe(boundsAround, () => {
  it('contains what is near and nothing far away', () => {
    const bounds = boundsAround(vienna, 50_000);

    expect(isWithin({ latitude: 48.2, longitude: 16.9 }, bounds)).toBe(true);
    expect(isWithin(berlin, bounds)).toBe(false);
  });

  it('crosses the date line', () => {
    const bounds = boundsAround(suva, 1_200_000);

    expect(isWithin(apia, bounds)).toBe(true);
    expect(isWithin(vienna, bounds)).toBe(false);
  });
});
