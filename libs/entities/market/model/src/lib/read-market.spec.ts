import { readMarket } from './read-market';
import { marketWords, selectMarkets } from './select-markets';
import type { Market } from './market';

const market: Market = {
  id: 'demo:1',
  status: 'draft',
  name: 'Alder Homes',
  clientId: 'demo:1',
  clientName: 'Somebody',
  address: 'alder-homes.invalid',
  country: 'AT',
  language: 'en',
  currency: 'EUR',
  blueprint: 'Goods',
  modules: ['purchase/bag'],
  listings: 40,
  version: 1,
};

describe(readMarket, () => {
  it('reads what we send, and nothing else', () => {
    expect(readMarket({ ...market, surprise: true })).toEqual(market);
  });

  it('refuses it without name', () => {
    expect(readMarket({ ...market, name: undefined })).toBeUndefined();
    expect(readMarket({ ...market, status: 'made-up' })).toBeUndefined();
    expect(readMarket('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readMarket({ ...market, logo: Symbol() })).toEqual(market);
  });
});

describe(selectMarkets, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...market, id: `demo:${id}` }));
    const all = [market, ...others];

    expect(marketWords(market)).toContain('Alder Homes');
    expect(
      selectMarkets(all, { text: 'alder', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectMarkets(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectMarkets(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
