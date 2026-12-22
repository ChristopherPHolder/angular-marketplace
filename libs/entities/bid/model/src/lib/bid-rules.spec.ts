import type { Bid } from './bid';
import {
  canBidBecome,
  highestBid,
  isBidOpen,
  lowestNextBid,
  nextBidStatuses,
} from './bid-rules';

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
const create = (changes: Partial<Bid> = {}): Bid => ({ ...bid, ...changes });

describe('the rules of a bid', () => {
  it('goes from leading only where it may', () => {
    const one = create({ status: 'leading' });

    expect(nextBidStatuses(one)).toEqual(['outbid', 'won', 'withdrawn']);
    expect(canBidBecome(one, 'outbid')).toBe(true);
    expect(canBidBecome(one, 'lost')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isBidOpen(create({ status: 'leading' }))).toBe(true);
    expect(isBidOpen(create({ status: 'won' }))).toBe(false);
  });

  const euros = (amount: number) => ({ amount, currency: 'EUR' });

  it('finds the highest that still counts', () => {
    const bids = [
      create({
        id: 'demo:1',
        amount: euros(40),
        placedAt: '2026-03-09T12:00:00Z',
      }),
      create({
        id: 'demo:2',
        amount: euros(40),
        placedAt: '2026-03-09T11:00:00Z',
      }),
      create({ id: 'demo:3', amount: euros(90), status: 'withdrawn' }),
    ];

    expect(highestBid(bids)?.id).toBe('demo:2');
    expect(highestBid([])).toBeUndefined();
  });

  it('asks for a round step more', () => {
    expect(lowestNextBid(euros(10))).toEqual(euros(11));
    expect(lowestNextBid(euros(240))).toEqual(euros(260));
    expect(lowestNextBid(euros(8000))).toEqual(euros(8400));
  });
});
