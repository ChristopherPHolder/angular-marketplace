import { fitWish, limitsOf, monthsFor, usualWish } from './loan-wish';

describe(usualWish, () => {
  it.each([
    { price: 18_000, down: 3500, months: 48 },
    { price: 420_000, down: 85_000, months: 240 },
    { price: 900, down: 200, months: 48 },
  ])('for $price is $down at once and $months months', (wish) => {
    expect(usualWish(wish.price)).toEqual(wish);
  });
});

describe(fitWish, () => {
  it('keeps what is possible', () => {
    const wish = { price: 18_000, down: 4000, months: 36 };

    expect(fitWish(wish)).toEqual(wish);
  });

  it('brings back what nobody lends', () => {
    expect(fitWish({ price: 18_000, down: 90_000, months: 900 })).toEqual({
      price: 18_000,
      down: 16_000,
      months: 120,
    });
    expect(fitWish({ price: -4, down: -4, months: 0 })).toEqual({
      price: 500,
      down: 0,
      months: 6,
    });
  });
});

describe(monthsFor, () => {
  it('goes as far as somebody who lends that much', () => {
    expect(monthsFor(700)).toEqual({ from: 6, to: 48 });
    expect(monthsFor(300_000)).toEqual({ from: 120, to: 420 });
  });

  it('knows everybody when nobody lends that much', () => {
    expect(monthsFor(5_000_000)).toEqual({ from: 6, to: 420 });
  });
});

describe(limitsOf, () => {
  it('asks in years when it takes many of them', () => {
    expect(limitsOf({ price: 420_000, down: 85_000, months: 240 })).toEqual({
      down: { from: 0, to: 377_500, step: 2500 },
      months: { from: 120, to: 420, step: 12 },
    });
  });
});
