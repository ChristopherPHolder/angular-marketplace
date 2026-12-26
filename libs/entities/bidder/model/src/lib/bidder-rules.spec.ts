import type { Bidder } from './bidder';
import { bidderProblem, mayBid } from './bidder-rules';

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
const create = (changes: Partial<Bidder> = {}): Bidder => ({
  ...bidder,
  ...changes,
});

describe('the rules of a bidder', () => {
  const euros = (amount: number) => ({ amount, currency: 'EUR' });

  it('lets those bid who were let in, up to their limit', () => {
    expect(mayBid({ status: 'approved', limit: euros(100) }, euros(90))).toBe(
      true,
    );
    expect(mayBid({ status: 'approved', limit: euros(100) }, euros(110))).toBe(
      false,
    );
    expect(mayBid({ status: 'registered' }, euros(1))).toBe(false);
    expect(bidderProblem(create({ limit: euros(0) }))).toBe(
      'A limit has to be more than nothing',
    );
  });
});
