import { readAuctionSale } from './read-auction-sale';
import { auctionSaleWords, selectAuctionSales } from './select-auction-sales';
import type { AuctionSale } from './auction-sale';

const auctionSale: AuctionSale = {
  id: 'demo:1',
  status: 'planned',
  name: 'Spring sale of furniture',
  about: 'Pieces from three houses, all looked at by us.',
  kind: 'online',
  startsAt: '2026-03-09T12:00:00Z',
  endsAt: '2026-03-09T12:00:00Z',
  premium: 5,
  lots: 0,
  total: { amount: 0, currency: 'EUR' },
};

describe(readAuctionSale, () => {
  it('reads what we send, and nothing else', () => {
    expect(readAuctionSale({ ...auctionSale, surprise: true })).toEqual(
      auctionSale,
    );
  });

  it('refuses it without name', () => {
    expect(
      readAuctionSale({ ...auctionSale, name: undefined }),
    ).toBeUndefined();
    expect(
      readAuctionSale({ ...auctionSale, status: 'made-up' }),
    ).toBeUndefined();
    expect(readAuctionSale('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readAuctionSale({ ...auctionSale, cover: Symbol() })).toEqual(
      auctionSale,
    );
  });
});

describe(selectAuctionSales, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...auctionSale,
      id: `demo:${id}`,
    }));
    const all = [auctionSale, ...others];

    expect(auctionSaleWords(auctionSale)).toContain('Spring sale of furniture');
    expect(
      selectAuctionSales(all, { text: 'spring', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectAuctionSales(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectAuctionSales(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
