import { atQuantity, priceSteps } from './price-steps';

const euros = (amount: number) => ({ amount, currency: 'EUR' });
const NAILS = {
  title: 'Nails',
  price: euros(5),
  attributes: { 'price-steps': ['50 | 3.5', '10 | 4.2', 'many | 1', '20 | '] },
};

describe(priceSteps, () => {
  it('starts with one piece, and leaves out what makes no sense', () => {
    expect(priceSteps(NAILS)).toEqual([
      { from: 1, price: euros(5) },
      { from: 10, price: euros(4.2) },
      { from: 50, price: euros(3.5) },
    ]);
  });

  it('has none for a listing with one price', () => {
    expect(priceSteps({ price: euros(5), attributes: {} })).toEqual([]);
  });
});

describe(atQuantity, () => {
  it.each([
    [1, 5],
    [9, 5],
    [10, 4.2],
    [49, 4.2],
    [500, 3.5],
  ])('for %i pieces asks %f each', (quantity, amount) => {
    expect(atQuantity(NAILS, quantity).price).toEqual(euros(amount));
  });

  it('leaves a listing with one price as it is', () => {
    const listing = { price: euros(5), attributes: {} };

    expect(atQuantity(listing, 100)).toBe(listing);
  });
});
