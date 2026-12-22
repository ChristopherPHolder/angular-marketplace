import { readPrice } from './read-price';
import { priceWords, selectPrices } from './select-prices';
import type { Price } from './price';

const price: Price = {
  id: 'demo:1',
  amount: { amount: 5, currency: 'EUR' },
  per: 'once',
  note: 'Price',
  taxIncluded: false,
  negotiable: false,
};

describe(readPrice, () => {
  it('reads what we send, and nothing else', () => {
    expect(readPrice({ ...price, surprise: true })).toEqual(price);
  });

  it('refuses it without amount', () => {
    expect(readPrice({ ...price, amount: undefined })).toBeUndefined();

    expect(readPrice('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readPrice({ ...price, before: Symbol() })).toEqual(price);
  });
});

describe(selectPrices, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...price, id: `demo:${id}` }));
    const all = [price, ...others];

    expect(priceWords(price)).toContain('Price');
    expect(
      selectPrices(all, { text: 'price', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectPrices(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectPrices(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
