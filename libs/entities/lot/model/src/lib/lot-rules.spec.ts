import type { Lot } from './lot';
import { lotProblem, nextLotBid } from './lot-rules';

const lot: Lot = {
  id: 'demo:1',
  status: 'draft',
  number: 1,
  title: 'Station clock',
  description: 'It runs. One glass has a small chip.',
  saleId: 'demo:1',
  saleName: 'Somebody',
  estimate: { amount: 50, currency: 'EUR' },
  startingPrice: { amount: 20, currency: 'EUR' },
  bids: 0,
  closesAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Lot> = {}): Lot => ({ ...lot, ...changes });

describe('the rules of a lot', () => {
  const euros = (amount: number) => ({ amount, currency: 'EUR' });

  it('asks for a step more than the highest bid', () => {
    expect(nextLotBid({ startingPrice: euros(50) })).toEqual(euros(50));
    expect(
      nextLotBid({ startingPrice: euros(50), highest: euros(200) }),
    ).toEqual(euros(210));
  });

  it('is only sold with a bid', () => {
    expect(lotProblem(create({ status: 'sold', highest: undefined }))).toBe(
      'Nobody bid on it',
    );
  });
});
