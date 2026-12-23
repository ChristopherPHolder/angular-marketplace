import { readMarket } from './read-market';
import { marketWords, selectMarkets } from './select-markets';
import type { Market } from './market';

const tradingMarket: Market = {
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
    expect(readMarket({ ...tradingMarket, surprise: true })).toEqual(
      tradingMarket,
    );
  });

  it('refuses it without name', () => {
    expect(readMarket({ ...tradingMarket, name: undefined })).toBeUndefined();
    expect(readMarket({ ...tradingMarket, status: 'made-up' })).toBeUndefined();
    expect(readMarket('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readMarket({ ...tradingMarket, logo: Symbol() })).toEqual(
      tradingMarket,
    );
  });
});

describe(selectMarkets, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...tradingMarket,
      id: `demo:${id}`,
    }));
    const all = [tradingMarket, ...others];

    expect(marketWords(tradingMarket)).toContain('Alder Homes');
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
