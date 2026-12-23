import { listingMother } from '@marketplace/entities/listing/testing';
import { NO_CHANGE, planChange, possibleChanges } from './bulk-change';

const euros = (amount: number) => ({ amount, currency: 'EUR' });

describe(planChange, () => {
  const lamp = listingMother.build({
    id: 'demo:1',
    price: euros(80),
    previousPrice: undefined,
    quantity: 4,
    saleMode: 'fixed-price',
  });

  it('takes a part off, and remembers the price from before', () => {
    const [{ changes }] = planChange([lamp], {
      ...NO_CHANGE,
      price: 'percentage',
      priceBy: -15,
    });

    expect(changes).toEqual({ price: euros(68), previousPrice: euros(80) });
  });

  it('keeps the first price when something gets cheaper twice', () => {
    const reduced = { ...lamp, previousPrice: euros(100) };

    const [{ changes }] = planChange([reduced], {
      ...NO_CHANGE,
      price: 'amount',
      priceBy: -10,
    });

    expect(changes.previousPrice).toEqual(euros(100));
  });

  it('is no longer reduced once the price goes up', () => {
    const [{ changes }] = planChange([{ ...lamp, previousPrice: euros(100) }], {
      ...NO_CHANGE,
      price: 'percentage',
      priceBy: 10,
    });

    expect(changes).toEqual({ price: euros(88), previousPrice: euros(88) });
  });

  it.each([
    ['exact', 67.45],
    ['whole', 67],
    ['ninety-nine', 66.99],
  ] as const)('ends prices %s', (ending, amount) => {
    const [{ changes }] = planChange([{ ...lamp, price: euros(71) }], {
      ...NO_CHANGE,
      price: 'percentage',
      priceBy: -5,
      ending,
    });

    expect(changes.price).toEqual(euros(amount));
  });

  it('never has less than nothing in stock', () => {
    const [{ changes }] = planChange([lamp], {
      ...NO_CHANGE,
      quantity: 'add',
      quantityBy: -9,
    });

    expect(changes).toEqual({ quantity: 0 });
  });

  it('says what can’t be done, and leaves it out', () => {
    const auction = {
      ...lamp,
      id: 'demo:2',
      saleMode: 'auction' as const,
      bids: 3,
    };
    const cheap = { ...lamp, id: 'demo:3', price: euros(5) };

    const planned = planChange([lamp, auction, cheap], {
      ...NO_CHANGE,
      price: 'amount',
      priceBy: -10,
    });

    expect(planned.map(({ problem }) => problem)).toEqual([
      undefined,
      'Somebody has bid on it',
      'There would be no price left',
    ]);
    expect([...possibleChanges(planned).keys()]).toEqual(['demo:1']);
  });
});
