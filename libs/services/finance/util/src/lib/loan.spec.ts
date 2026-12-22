import { amountToBorrow, effectiveInterest, loanCost, loanFor } from './loan';

describe(loanCost, () => {
  // Worked out apart from this code, by paying the loans off month by month.
  it.each([
    { amount: 10_000, months: 12, interest: 6, monthly: 860.66, cost: 327.97 },
    {
      amount: 16_000,
      months: 48,
      interest: 5.4,
      monthly: 371.37,
      cost: 1825.99,
    },
    {
      amount: 360_000,
      months: 360,
      interest: 3.6,
      monthly: 1636.72,
      cost: 229_220.37,
    },
  ])(
    'knows what $amount over $months months at $interest % costs',
    ({ monthly, cost, ...loan }) => {
      expect(loanCost(loan)).toEqual({
        monthly,
        cost,
        total: loan.amount + cost,
      });
    },
  );

  it('is paid off after the last month', () => {
    const { monthly } = loanCost({ amount: 5000, months: 24, interest: 7.2 });

    let left = 5000;
    for (let month = 0; month < 24; month++) {
      left += (left * 7.2) / 1200 - monthly;
    }

    // What is left is only the rounding of 24 payments.
    expect(Math.abs(left)).toBeLessThan(0.25);
  });

  it('only divides when there is no interest', () => {
    expect(loanCost({ amount: 1000, months: 3, interest: 0 })).toEqual({
      monthly: 333.33,
      cost: 0,
      total: 1000,
    });
  });

  it('costs nothing to borrow nothing', () => {
    expect(loanCost({ amount: 0, months: 12, interest: 6 })).toEqual({
      monthly: 0,
      cost: 0,
      total: 0,
    });
  });
});

describe(loanFor, () => {
  it('knows how much a payment a month covers', () => {
    expect(loanFor({ monthly: 300, months: 48, interest: 5.4 })).toBe(12_924);
  });

  it('is what the loan costs the other way around', () => {
    const { monthly } = loanCost({
      amount: loanFor({ monthly: 300, months: 48, interest: 5.4 }),
      months: 48,
      interest: 5.4,
    });

    expect(monthly).toBeCloseTo(300, 1);
    expect(monthly).toBeLessThanOrEqual(300);
  });

  it('adds up the payments when there is no interest', () => {
    expect(loanFor({ monthly: 100, months: 36, interest: 0 })).toBe(3600);
  });
});

describe(effectiveInterest, () => {
  it.each([
    [0, 0],
    [5.4, 5.54],
    [6, 6.17],
  ])('is a little more than the %d %% the bank names', (named, effective) => {
    expect(effectiveInterest(named)).toBe(effective);
  });
});

describe(amountToBorrow, () => {
  it('leaves out what is paid right away', () => {
    expect(amountToBorrow(20_000, 4000)).toBe(16_000);
  });

  it('is nothing when somebody pays more than it costs', () => {
    expect(amountToBorrow(3000, 5000)).toBe(0);
  });
});
