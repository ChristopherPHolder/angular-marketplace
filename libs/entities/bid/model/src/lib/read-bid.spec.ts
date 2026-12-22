import { readBid } from './read-bid';
import { bidWords, selectBids } from './select-bids';
import type { Bid } from './bid';

const bid: Bid = {
  id: 'demo:1',
  status: 'leading',
  listingId: 'demo:1',
  listingName: 'Somebody',
  bidderId: 'demo:1',
  bidderName: 'Somebody',
  amount: { amount: 20, currency: 'EUR' },
  automatic: false,
  position: 1,
  placedAt: '2026-03-09T12:00:00Z',
  endsAt: '2026-03-09T12:00:00Z',
};

describe(readBid, () => {
  it('reads what we send, and nothing else', () => {
    expect(readBid({ ...bid, surprise: true })).toEqual(bid);
  });

  it('refuses it without listingId', () => {
    expect(readBid({ ...bid, listingId: undefined })).toBeUndefined();
    expect(readBid({ ...bid, status: 'made-up' })).toBeUndefined();
    expect(readBid('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readBid({ ...bid, maximum: Symbol() })).toEqual(bid);
  });
});

describe(selectBids, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...bid, id: `demo:${id}` }));
    const all = [bid, ...others];

    expect(bidWords(bid)).toContain('Somebody');
    expect(
      selectBids(all, { text: 'somebody', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectBids(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectBids(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
