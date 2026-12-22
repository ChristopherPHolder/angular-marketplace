import { fitOf, rangeIn, scaleAround } from './fit-of';

describe(rangeIn, () => {
  it.each([
    [
      { from: 160, to: 180 },
      { from: 160, to: 180 },
    ],
    [{ from: 3 }, { from: 3 }],
    [21, { from: 21, to: 21 }],
    ['any', undefined],
    [undefined, undefined],
  ])('reads %j', (value, range) => {
    expect(rangeIn(value)).toEqual(range);
  });
});

describe(scaleAround, () => {
  it.each([
    ['what was asked for', { from: 1, to: 2 }, { from: 0, to: 10 }, [0, 10]],
    [
      'a quarter beyond',
      { from: 160, to: 180 },
      { from: 0, to: 0 },
      [155, 185],
    ],
    ['never below none', { from: 2, to: 18 }, { from: 0, to: 0 }, [0, 22]],
    ['below it with frost', { from: -8, to: 8 }, { from: 0, to: 0 }, [-12, 12]],
    ['an open end', { from: 100 }, { from: 0, to: 0 }, [75, 125]],
  ])('takes %s', (_, range, asked, [from, to]) => {
    expect(scaleAround(range, asked)).toEqual({ from, to });
  });
});

describe(fitOf, () => {
  const suits = { from: -10, to: 20 };

  it.each([
    [-15, 'below'],
    [-10, 'fits'],
    [5, 'best'],
    [21, 'above'],
  ])('says %d is “%s”', (value, fit) => {
    expect(fitOf(value, suits, { from: 0, to: 10 })).toBe(fit);
  });

  it('has no limit where nobody gave one', () => {
    expect(fitOf(500, { from: 160 })).toBe('fits');
  });
});
