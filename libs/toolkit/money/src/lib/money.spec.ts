import { formatMoney, percentageOf, sumMoney } from './money';

describe(formatMoney, () => {
  it('leaves out empty cents', () => {
    expect(formatMoney({ amount: 1250, currency: 'EUR' })).toBe('€1,250');
  });

  it('keeps cents that matter', () => {
    expect(formatMoney({ amount: 12.5, currency: 'USD' })).toBe('$12.50');
  });
});

describe(sumMoney, () => {
  it('adds without rounding errors', () => {
    const prices = [
      { amount: 0.1, currency: 'EUR' },
      { amount: 0.2, currency: 'EUR' },
    ];

    expect(sumMoney(prices, 'EUR')).toEqual({ amount: 0.3, currency: 'EUR' });
  });

  it('refuses to mix currencies', () => {
    expect(() => sumMoney([{ amount: 1, currency: 'USD' }], 'EUR')).toThrow(
      "Can't add USD to EUR",
    );
  });
});

describe(percentageOf, () => {
  it('takes a share of a price', () => {
    expect(percentageOf({ amount: 250, currency: 'EUR' }, 10)).toEqual({
      amount: 25,
      currency: 'EUR',
    });
  });
});
