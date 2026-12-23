import { placesLeft } from './plan-places';

describe(placesLeft, () => {
  it('counts what still fits', () => {
    expect(placesLeft(4)).toBe(46);
  });

  it('never goes below nothing', () => {
    expect(placesLeft(12, 10)).toBe(0);
  });
});
