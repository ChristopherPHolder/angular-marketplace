import type { Fact } from './facts';
import { paidBack, suggestOutcome } from './outcome';

const fact = (speaksFor: Fact['speaksFor'], id = 'parcel'): Fact => ({
  id,
  speaksFor,
  label: 'Something we know',
});

describe(suggestOutcome, () => {
  it('follows most of the facts', () => {
    expect(suggestOutcome([fact('buyer'), fact('nobody')])).toBe('buyer');
    expect(suggestOutcome([fact('seller'), fact('seller')])).toBe('seller');
    expect(suggestOutcome([fact('seller'), fact('buyer')])).toBe('split');
  });

  it('says nothing without facts', () => {
    expect(suggestOutcome([fact('nobody')])).toBeUndefined();
  });

  it('gives small amounts back whatever else there is', () => {
    expect(
      suggestOutcome([
        fact('buyer', 'small'),
        fact('seller'),
        fact('seller', 'many'),
      ]),
    ).toBe('buyer');
  });
});

describe(paidBack, () => {
  const amount = { amount: 79.99, currency: 'EUR' };

  it('is all, nothing or a part of it, to the cent', () => {
    expect(paidBack(amount, 'buyer').amount).toBe(79.99);
    expect(paidBack(amount, 'seller').amount).toBe(0);
    expect(paidBack(amount, 'split', 30).amount).toBe(24);
  });
});
