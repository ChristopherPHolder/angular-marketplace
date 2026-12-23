import type { Budget } from './budget';
import {
  budgetLeft,
  budgetProblem,
  budgetUsed,
  canBudgetBecome,
  isBudgetOpen,
  nextBudgetStatuses,
} from './budget-rules';

const budget: Budget = {
  id: 'demo:1',
  status: 'planned',
  title: 'Office supplies',
  companyId: 'demo:1',
  companyName: 'Somebody',
  period: 'month',
  amount: { amount: 500, currency: 'EUR' },
  spent: { amount: 0, currency: 'EUR' },
  warnAt: 60,
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  startsAt: '2026-03-09T12:00:00Z',
  endsAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Budget> = {}): Budget => ({
  ...budget,
  ...changes,
});

describe('the rules of a budget', () => {
  it('goes from planned only where it may', () => {
    const one = create({ status: 'planned' });

    expect(nextBudgetStatuses(one)).toEqual(['active', 'archived']);
    expect(canBudgetBecome(one, 'active')).toBe(true);
    expect(canBudgetBecome(one, 'closed')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isBudgetOpen(create({ status: 'planned' }))).toBe(true);
    expect(isBudgetOpen(create({ status: 'archived' }))).toBe(false);
  });

  const euros = (amount: number) => ({ amount, currency: 'EUR' });

  it('shows what is used and left', () => {
    expect(budgetUsed({ amount: euros(200), spent: euros(50) })).toBe(25);
    expect(budgetLeft({ amount: euros(200), spent: euros(250) })).toEqual(
      euros(0),
    );
  });

  it('needs money and an end after its start', () => {
    expect(budgetProblem(create({ amount: euros(0) }))).toBe(
      'A budget needs money in it',
    );
    expect(
      budgetProblem(
        create({
          amount: euros(10),
          warnAt: 80,
          startsAt: '2026-04-02T00:00:00Z',
          endsAt: '2026-04-01T00:00:00Z',
        }),
      ),
    ).toBe('It can’t end before it starts');
  });
});
