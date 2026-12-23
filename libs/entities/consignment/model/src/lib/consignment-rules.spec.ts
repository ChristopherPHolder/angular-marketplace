import type { Consignment } from './consignment';
import {
  canConsignmentBecome,
  consignmentProblem,
  isConsignmentOpen,
  nextConsignmentStatuses,
  payoutFor,
} from './consignment-rules';

const consignment: Consignment = {
  id: 'demo:1',
  status: 'offered',
  title: 'A clock from a railway station',
  description: 'It runs. One glass has a small chip.',
  consignorId: 'demo:1',
  consignorName: 'Somebody',
  estimate: { amount: 50, currency: 'EUR' },
  commission: 5,
  pieces: 1,
  receivedAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Consignment> = {}): Consignment => ({
  ...consignment,
  ...changes,
});

describe('the rules of a consignment', () => {
  it('goes from offered only where it may', () => {
    const one = create({ status: 'offered' });

    expect(nextConsignmentStatuses(one)).toEqual(['accepted', 'declined']);
    expect(canConsignmentBecome(one, 'accepted')).toBe(true);
    expect(canConsignmentBecome(one, 'listed')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isConsignmentOpen(create({ status: 'offered' }))).toBe(true);
    expect(isConsignmentOpen(create({ status: 'sold' }))).toBe(false);
  });

  const euros = (amount: number) => ({ amount, currency: 'EUR' });

  it('takes our share before paying out', () => {
    expect(payoutFor({ commission: 15 }, euros(200))).toEqual(euros(170));
  });

  it('keeps the lowest price within the estimate', () => {
    expect(
      consignmentProblem(
        create({ estimate: euros(100), reserve: euros(200), pieces: 1 }),
      ),
    ).toBe('The lowest price is above the estimate');
  });
});
