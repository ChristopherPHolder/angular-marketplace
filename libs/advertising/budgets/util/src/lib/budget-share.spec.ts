import { budgetShare } from './budget-share';

const euros = (amount: number) => ({ amount, currency: 'EUR' as const });

describe(budgetShare, () => {
  it('says how much is used', () => {
    expect(budgetShare({ budget: euros(200), spent: euros(50) })).toBe(25);
  });

  it('never says more than all of it', () => {
    expect(budgetShare({ budget: euros(10), spent: euros(12) })).toBe(100);
  });

  it('says nothing without a budget', () => {
    expect(budgetShare({ spent: euros(5) })).toBeUndefined();
  });
});
