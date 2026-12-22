import { placesOnRuler } from './ruler';

describe(placesOnRuler, () => {
  it('makes a long wait look long', () => {
    expect(placesOnRuler(['2010-01-01', '2015-01-01', '2020-01-01'])).toEqual([
      0, 50, 100,
    ]);
    const [, second] = placesOnRuler(['2010', '2011', '2020']);
    expect(second).toBeCloseTo(10, 0);
  });

  it('keeps those apart that are close together', () => {
    expect(
      placesOnRuler(
        ['2010-01-01', '2010-01-02', '2010-01-03', '2020-01-01'],
        5,
      ),
    ).toEqual([0, 5, 10, 100]);
  });

  it('keeps everything on the ruler, even when the end is crowded', () => {
    expect(
      placesOnRuler(
        ['2010-01-01', '2019-12-30', '2019-12-31', '2020-01-01'],
        5,
      ),
    ).toEqual([0, 90, 95, 100]);
  });

  it('puts a single moment at the start', () => {
    expect(placesOnRuler(['2010'])).toEqual([0]);
    expect(placesOnRuler([])).toEqual([]);
  });
});
