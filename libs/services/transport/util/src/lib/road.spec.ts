import { roadKilometers } from './road';

describe(roadKilometers, () => {
  it('is longer than the straight line', () => {
    // One degree north is 111.2 km as the crow flies.
    expect(
      roadKilometers(
        { latitude: 47, longitude: 10 },
        { latitude: 48, longitude: 10 },
      ),
    ).toBe(145);
  });

  it('is never nothing, also around the corner', () => {
    const here = { latitude: 47, longitude: 10 };

    expect(roadKilometers(here, here)).toBe(1);
  });
});
