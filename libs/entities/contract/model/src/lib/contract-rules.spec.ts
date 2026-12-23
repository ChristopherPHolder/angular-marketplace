import type { Contract } from './contract';
import {
  canContractBecome,
  contractProblem,
  isContractOpen,
  nextContractStatuses,
} from './contract-rules';

const contract: Contract = {
  id: 'demo:1',
  status: 'draft',
  title: 'Delivery agreement',
  number: 'C-2001',
  kind: 'supply',
  companyId: 'demo:1',
  companyName: 'Somebody',
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  value: { amount: 1000, currency: 'EUR' },
  startsAt: '2026-03-09T12:00:00Z',
  endsAt: '2026-03-09T12:00:00Z',
  noticeDays: 14,
  renews: false,
};
const create = (changes: Partial<Contract> = {}): Contract => ({
  ...contract,
  ...changes,
});

describe('the rules of a contract', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextContractStatuses(one)).toEqual(['review', 'cancelled']);
    expect(canContractBecome(one, 'review')).toBe(true);
    expect(canContractBecome(one, 'signed')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isContractOpen(create({ status: 'draft' }))).toBe(true);
    expect(isContractOpen(create({ status: 'ended' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(
      contractProblem(
        create({
          startsAt: '2026-02-01T00:00:00Z',
          endsAt: '2026-01-01T00:00:00Z',
        }),
      ),
    ).toBe('It ends before it starts');
    expect(
      contractProblem(
        create({
          startsAt: '2026-01-01T00:00:00Z',
          endsAt: '2026-02-01T00:00:00Z',
        }),
      ),
    ).toBeUndefined();
  });
});
