import type { Repair } from './repair';
import { isRepairLate, repairProblem } from './repair-rules';

const repair: Repair = {
  id: 'demo:1',
  status: 'received',
  fault: 'Does not switch on',
  userId: 'demo:1',
  userName: 'Somebody',
  warranty: false,
  minutesWorked: 0,
  receivedAt: '2026-03-09T12:00:00Z',
  promisedAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Repair> = {}): Repair => ({
  ...repair,
  ...changes,
});

describe('the rules of a repair', () => {
  it('is late only while it is not ready', () => {
    const later = new Date('2026-04-01T00:00:00Z');

    expect(isRepairLate(create({ status: 'working' }), later)).toBe(true);
    expect(isRepairLate(create({ status: 'ready' }), later)).toBe(false);
  });

  it('is free under warranty', () => {
    const paid = create({
      warranty: true,
      cost: { amount: 20, currency: 'EUR' },
    });

    expect(repairProblem(paid)).toBe('Under warranty nobody pays');
  });
});
