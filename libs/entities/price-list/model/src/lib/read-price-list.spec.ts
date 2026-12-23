import { readPriceList } from './read-price-list';
import { priceListWords, selectPriceLists } from './select-price-lists';
import type { PriceList } from './price-list';

const priceList: PriceList = {
  id: 'demo:1',
  status: 'draft',
  name: 'Wholesale spring',
  discount: 0,
  validFrom: '2026-03-09T12:00:00Z',
  entries: [
    { product: 'Desk lamp', price: { amount: 5, currency: 'EUR' }, from: 1 },
  ],
};

describe(readPriceList, () => {
  it('reads what we send, and nothing else', () => {
    expect(readPriceList({ ...priceList, surprise: true })).toEqual(priceList);
  });

  it('refuses it without name', () => {
    expect(readPriceList({ ...priceList, name: undefined })).toBeUndefined();
    expect(readPriceList({ ...priceList, status: 'made-up' })).toBeUndefined();
    expect(readPriceList('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readPriceList({ ...priceList, validUntil: Symbol() })).toEqual(
      priceList,
    );
  });
});

describe(selectPriceLists, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...priceList, id: `demo:${id}` }));
    const all = [priceList, ...others];

    expect(priceListWords(priceList)).toContain('Wholesale spring');
    expect(
      selectPriceLists(all, { text: 'wholesale', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectPriceLists(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectPriceLists(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
