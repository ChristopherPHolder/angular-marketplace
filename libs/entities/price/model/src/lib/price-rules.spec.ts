import type { Price } from './price';
import { discountOf, isPriceValid, priceTitle, taxIn } from './price-rules';

const price: Price = {
  id: 'demo:1',
  amount: { amount: 5, currency: 'EUR' },
  per: 'once',
  note: 'Price',
  taxIncluded: false,
  negotiable: false,
};
const create = (changes: Partial<Price> = {}): Price => ({
  ...price,
  ...changes,
});

describe('the rules of a price', () => {
  it('has a readable title', () => {
    expect(priceTitle(create())).toBe('Price');
  });

  it('only calls it a discount when it cost more before', () => {
    const amount = { amount: 75, currency: 'EUR' };

    expect(
      discountOf({ amount, before: { amount: 100, currency: 'EUR' } }),
    ).toBe(25);
    expect(
      discountOf({ amount, before: { amount: 60, currency: 'EUR' } }),
    ).toBeUndefined();
    expect(
      discountOf({ amount, before: { amount: 100, currency: 'CHF' } }),
    ).toBeUndefined();
  });

  it('knows the tax inside and on top', () => {
    const amount = { amount: 120, currency: 'EUR' };

    expect(
      taxIn(create({ amount, taxRate: 20, taxIncluded: true })).amount,
    ).toBe(20);
    expect(
      taxIn(create({ amount, taxRate: 20, taxIncluded: false })).amount,
    ).toBe(24);
  });

  it('ends when it says so', () => {
    const price = create({ validUntil: '2026-03-09T12:00:00Z' });

    expect(isPriceValid(price, new Date('2026-03-09T11:00:00Z'))).toBe(true);
    expect(isPriceValid(price, new Date('2026-03-10T11:00:00Z'))).toBe(false);
  });
});
