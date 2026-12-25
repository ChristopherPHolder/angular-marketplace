import type { Consignment } from './consignment';
import { consignmentProblem, payoutFor } from './consignment-rules';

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
