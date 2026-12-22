import { amountIn, shareBetween, toNumber } from './amounts';

describe(amountIn, () => {
  it.each([
    [82, { unit: 'm²' }, { value: 82, unit: 'm²' }],
    [{ value: 750, unit: 'ml' }, { unit: 'l' }, { value: 750, unit: 'ml' }],
    [{ amount: 90, currency: 'EUR' }, {}, { value: 90, unit: 'money' }],
    [13, { settings: { format: 'percent' } }, { value: 13, unit: '%' }],
    ['4.5', undefined, { value: 4.5 }],
    [0, undefined, { value: 0 }],
  ])('finds the number in %j', (value, attribute, amount) => {
    expect(amountIn(value, attribute)).toEqual(amount);
  });

  it.each([undefined, '', 'plenty', true, {}])(
    'knows that %j isn’t one',
    (value) => {
      expect(amountIn(value, { unit: 'km' })).toBeUndefined();
    },
  );
});

describe(toNumber, () => {
  it.each([
    [' 1200 ', 1200],
    ['-4.5', -4.5],
    ['12 km', undefined],
    ['', undefined],
    [undefined, undefined],
  ])('reads %j as %s', (text, number) => {
    expect(toNumber(text)).toBe(number);
  });
});

describe(shareBetween, () => {
  it.each([
    [5, 0, 10, 0.5],
    [12, 0, 10, 1],
    [-1, 0, 10, 0],
    [3, 8, 0, 0.625],
    [3, 3, 3, 0],
  ])('puts %d between %d and %d at %d', (value, from, to, share) => {
    expect(shareBetween(value, from, to)).toBe(share);
  });
});
