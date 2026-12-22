import { OrderLine } from '@marketplace/entities/order/model';
import {
  listReturned,
  moneyBackFor,
  needsPhotos,
  whoPaysTheWayBack,
} from './return-request';

const euros = (amount: number) => ({ amount, currency: 'EUR' });

const LINES: readonly OrderLine[] = [
  { listingId: 'demo:1', listingName: 'Lamp', quantity: 2, price: euros(20) },
  { listingId: 'demo:2', listingName: 'Chair', quantity: 1, price: euros(60) },
];

describe(moneyBackFor, () => {
  it('keeps the delivery while something stays', () => {
    expect(moneyBackFor(order({ total: 105 }), [1, 0])).toEqual({
      items: euros(20),
      delivery: euros(0),
      total: euros(20),
    });
  });

  it('gives the delivery back too when everything goes back', () => {
    expect(moneyBackFor(order({ total: 105 }), [2, 1]).total).toEqual(
      euros(105),
    );
  });

  it('spreads a voucher over everything', () => {
    // €100 of things for €80, because of a voucher.
    expect(moneyBackFor(order({ total: 85 }), [0, 1]).items).toEqual(euros(48));
  });

  function order({ total }: { readonly total: number }) {
    return {
      lines: LINES,
      subtotal: euros(100),
      delivery: euros(5),
      total: euros(total),
    };
  }
});

describe('reasons', () => {
  it('lets the one pay who is the reason', () => {
    expect(whoPaysTheWayBack('changed-mind')).toBe('buyer');
    expect(whoPaysTheWayBack('damaged')).toBe('seller');
  });

  it('asks for photos of what is wrong', () => {
    expect(needsPhotos('damaged')).toBe(true);
    expect(needsPhotos('changed-mind')).toBe(false);
    expect(needsPhotos(undefined)).toBe(false);
  });
});

describe(listReturned, () => {
  it('leaves out what stays', () => {
    expect(listReturned(LINES, [2, 0])).toBe('2 × Lamp');
    expect(listReturned(LINES, [1, 1])).toBe('1 × Lamp, 1 × Chair');
  });
});
