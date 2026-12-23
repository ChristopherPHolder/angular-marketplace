import type { Requisition } from './requisition';
import {
  canRequisitionBecome,
  isRequisitionOpen,
  nextRequisitionStatuses,
  requisitionProblem,
  requisitionTotal,
} from './requisition-rules';

const requisition: Requisition = {
  id: 'demo:1',
  status: 'draft',
  title: 'Lamps for the reading room',
  requesterId: 'demo:1',
  requesterName: 'Somebody',
  companyId: 'demo:1',
  companyName: 'Somebody',
  quantity: 1,
  unitPrice: { amount: 10, currency: 'EUR' },
  total: { amount: 10, currency: 'EUR' },
  createdAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Requisition> = {}): Requisition => ({
  ...requisition,
  ...changes,
});

describe('the rules of a requisition', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextRequisitionStatuses(one)).toEqual(['waiting', 'cancelled']);
    expect(canRequisitionBecome(one, 'waiting')).toBe(true);
    expect(canRequisitionBecome(one, 'approved')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isRequisitionOpen(create({ status: 'draft' }))).toBe(true);
    expect(isRequisitionOpen(create({ status: 'ordered' }))).toBe(false);
  });

  const large = create({
    quantity: 10,
    unitPrice: { amount: 120, currency: 'EUR' },
    requesterId: 'demo:3',
    approverId: undefined,
  });

  it('adds up', () => {
    expect(requisitionTotal(large)).toEqual({ amount: 1200, currency: 'EUR' });
  });

  it('needs a second person when it is large', () => {
    expect(requisitionProblem({ ...large, status: 'approved' })).toBe(
      'Somebody has to approve this first',
    );
    expect(
      requisitionProblem({
        ...large,
        status: 'approved',
        approverId: 'demo:3',
      }),
    ).toBe('Somebody else has to approve it');
    expect(
      requisitionProblem({
        ...large,
        status: 'approved',
        approverId: 'demo:27',
      }),
    ).toBeUndefined();
    expect(
      requisitionProblem({ ...large, status: 'rejected', answer: undefined }),
    ).toBe('Say why not');
  });
});
