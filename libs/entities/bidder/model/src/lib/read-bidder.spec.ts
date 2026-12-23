import { readBidder } from './read-bidder';
import { bidderWords, selectBidders } from './select-bidders';
import type { Bidder } from './bidder';

const bidder: Bidder = {
  id: 'demo:1',
  status: 'registered',
  paddle: 'A-104',
  userId: 'demo:1',
  userName: 'Somebody',
  saleId: 'demo:1',
  saleName: 'Somebody',
  way: 'online',
  depositPaid: false,
  bids: 0,
  won: 0,
  registeredAt: '2026-03-09T12:00:00Z',
};

describe(readBidder, () => {
  it('reads what we send, and nothing else', () => {
    expect(readBidder({ ...bidder, surprise: true })).toEqual(bidder);
  });

  it('refuses it without paddle', () => {
    expect(readBidder({ ...bidder, paddle: undefined })).toBeUndefined();
    expect(readBidder({ ...bidder, status: 'made-up' })).toBeUndefined();
    expect(readBidder('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readBidder({ ...bidder, limit: Symbol() })).toEqual(bidder);
  });
});

describe(selectBidders, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...bidder, id: `demo:${id}` }));
    const all = [bidder, ...others];

    expect(bidderWords(bidder)).toContain('A-104');
    expect(
      selectBidders(all, { text: 'a-104', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectBidders(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectBidders(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
