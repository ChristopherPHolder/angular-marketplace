import type { Till } from './till';
import {
  canTillBecome,
  isTillOpen,
  nextTillStatuses,
  tillDifference,
  tillProblem,
} from './till-rules';

const till: Till = {
  id: 'demo:1',
  status: 'closed',
  name: 'Front counter',
  storeId: 'demo:1',
  storeName: 'Somebody',
  float: { amount: 50, currency: 'EUR' },
  expected: { amount: 300, currency: 'EUR' },
  sales: 0,
};
const create = (changes: Partial<Till> = {}): Till => ({ ...till, ...changes });

describe('the rules of a till', () => {
  it('goes from closed only where it may', () => {
    const one = create({ status: 'closed' });

    expect(nextTillStatuses(one)).toEqual(['open']);
    expect(canTillBecome(one, 'open')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isTillOpen(create({ status: 'open' }))).toBe(true);
    expect(isTillOpen(create({ status: 'closed' }))).toBe(false);
  });

  const money = (amount: number) => ({ amount, currency: 'EUR' });

  it('says how much is missing', () => {
    expect(
      tillDifference(create({ expected: money(100), counted: money(97.5) })),
    ).toBe(-2.5);
    expect(tillDifference(create({ counted: undefined }))).toBeUndefined();
  });

  it('is only open with somebody at it', () => {
    expect(tillProblem(create({ status: 'open', userId: undefined }))).toBe(
      'Say who is at the till',
    );
  });
});
