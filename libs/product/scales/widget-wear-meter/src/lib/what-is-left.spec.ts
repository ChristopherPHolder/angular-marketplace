import { whatIsLeft } from './what-is-left';

const TREAD = { fresh: 8, worn: 2, perYear: 1 };
const HOURS = { fresh: 0, worn: 10_000, perYear: 500 };

describe(whatIsLeft, () => {
  it.each([
    ['something that gets less', 5, TREAD, 1, { share: 0.5, years: 3 }],
    ['something that adds up', 7500, HOURS, 1, { share: 0.25, years: 5 }],
    ['twice the use', 5, TREAD, 2, { share: 0.5, years: 1.5 }],
    ['worn out', 1.2, TREAD, 1, { share: 0, years: 0 }],
    ['better than new', 9, TREAD, 1, { share: 1, years: 6 }],
  ])('knows %s', (_, measured, part, use, left) => {
    expect(whatIsLeft(measured, part, use)).toEqual(left);
  });

  it('doesn’t guess how long when nobody said what a year takes', () => {
    expect(whatIsLeft(5, { ...TREAD, perYear: 0 })).toEqual({ share: 0.5 });
  });

  it('needs two different ends', () => {
    expect(whatIsLeft(5, { fresh: 3, worn: 3, perYear: 1 })).toBeUndefined();
  });
});
