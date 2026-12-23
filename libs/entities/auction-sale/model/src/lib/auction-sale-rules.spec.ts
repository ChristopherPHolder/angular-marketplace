import type { AuctionSale } from './auction-sale';
import {
  auctionSaleProblem,
  canAuctionSaleBecome,
  isAuctionSaleOpen,
  isBiddingTime,
  nextAuctionSaleStatuses,
} from './auction-sale-rules';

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
const create = (changes: Partial<AuctionSale> = {}): AuctionSale => ({
  ...auctionSale,
  ...changes,
});

describe('the rules of an auction', () => {
  it('goes from planned only where it may', () => {
    const one = create({ status: 'planned' });

    expect(nextAuctionSaleStatuses(one)).toEqual(['open', 'cancelled']);
    expect(canAuctionSaleBecome(one, 'open')).toBe(true);
    expect(canAuctionSaleBecome(one, 'closed')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isAuctionSaleOpen(create({ status: 'planned' }))).toBe(true);
    expect(isAuctionSaleOpen(create({ status: 'settled' }))).toBe(false);
  });

  const times = {
    startsAt: '2026-03-01T10:00:00Z',
    endsAt: '2026-03-02T10:00:00Z',
  };

  it('takes bids only while it is open', () => {
    const now = new Date('2026-03-01T12:00:00Z');

    expect(isBiddingTime(create({ ...times, status: 'open' }), now)).toBe(true);
    expect(isBiddingTime(create({ ...times, status: 'closed' }), now)).toBe(
      false,
    );
  });

  it('ends after it starts', () => {
    expect(
      auctionSaleProblem(
        create({ startsAt: times.endsAt, endsAt: times.startsAt }),
      ),
    ).toBe('It has to end after it starts');
  });
});
