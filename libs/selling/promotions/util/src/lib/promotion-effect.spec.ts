import { greatestShare, priceWith } from './promotion-effect';

const euros = (amount: number) => ({ amount, currency: 'EUR' });

describe(priceWith, () => {
  it('takes off a share or an amount', () => {
    expect(priceWith({ percentage: 15 }, euros(19.99))).toEqual({
      price: euros(16.99),
    });
    expect(priceWith({ amount: euros(5) }, euros(20))).toEqual({
      price: euros(15),
    });
  });

  it('says how much is missing before it counts', () => {
    expect(
      priceWith({ percentage: 10, minimum: euros(50) }, euros(30)),
    ).toEqual({ price: euros(30), missing: euros(20) });
  });
});

describe(greatestShare, () => {
  it('finds what an amount does to the cheapest thing', () => {
    expect(
      greatestShare({ amount: euros(15) }, [euros(100), euros(20)]),
    ).toBeCloseTo(0.75);
    expect(greatestShare({ amount: euros(15) }, [])).toBe(0);
  });
});
