import { budgetUsed, clickRate } from './campaign-rules';

describe('the rules of a campaign', () => {
  it('measures what it brings and costs', () => {
    const euros = (amount: number) => ({ amount, currency: 'EUR' });

    expect(clickRate({ impressions: 2000, clicks: 45 })).toBe(2.3);
    expect(clickRate({ impressions: 0, clicks: 0 })).toBe(0);
    expect(budgetUsed({ budget: euros(200), spent: euros(50) })).toBe(25);
    expect(budgetUsed({ budget: euros(200), spent: euros(260) })).toBe(100);
  });
});
