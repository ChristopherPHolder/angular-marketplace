import { byYear, costOf, effectOfExtra, repay } from './repayment';

const LOAN = { amount: 12_000, months: 12, interest: 6 };

// The expected amounts were worked out apart from this code, with decimals.
describe(repay, () => {
  it.each([
    { way: 'equal', first: 1032.8, last: 1032.78, cost: 393.58 },
    { way: 'falling', first: 1060, last: 1005, cost: 390 },
    { way: 'last-large', first: 740.96, last: 4340.94, cost: 491.5 },
  ] as const)(
    'goes from $first to $last when it is $way',
    ({ way, first, last, cost }) => {
      const payments = repay(LOAN, { way });

      expect(payments).toHaveLength(12);
      expect(payments[0].amount).toBe(first);
      expect(payments[11]).toMatchObject({ amount: last, left: 0 });
      expect(costOf(payments).cost).toBe(cost);
    },
  );

  it('pays the interest first, and takes the rest off the loan', () => {
    expect(repay(LOAN).slice(0, 2)).toEqual([
      {
        month: 1,
        amount: 1032.8,
        interest: 60,
        repaid: 972.8,
        left: 11_027.2,
      },
      {
        month: 2,
        amount: 1032.8,
        interest: 55.14,
        repaid: 977.66,
        left: 10_049.54,
      },
    ]);
  });

  it('is done sooner and costs less with a little more each month', () => {
    const payments = repay(LOAN, { extra: 200 });

    expect(payments).toHaveLength(11);
    expect(payments[10].amount).toBe(4.6);
    expect(costOf(payments).cost).toBe(332.6);
  });

  it('ends with a payment of its own when it does not divide', () => {
    expect(
      repay({ amount: 1000, months: 3, interest: 0 }).map(
        ({ amount }) => amount,
      ),
    ).toEqual([333.33, 333.33, 333.34]);
  });

  it('has nothing to pay for nothing', () => {
    expect(repay({ ...LOAN, amount: 0 })).toEqual([]);
  });
});

describe(byYear, () => {
  it('adds up each year, also one that is not full', () => {
    const years = byYear(repay({ amount: 1800, months: 18, interest: 0 }));

    expect(
      years.map(({ year, amount, left, payments }) => [
        year,
        amount,
        left,
        payments.length,
      ]),
    ).toEqual([
      [1, 1200, 600, 12],
      [2, 600, 0, 6],
    ]);
  });
});

describe(effectOfExtra, () => {
  it('says how much sooner it is done, and what that saves', () => {
    const loan = { amount: 12_000, months: 48, interest: 6 };

    expect(effectOfExtra(loan, { way: 'equal', extra: 100 })).toEqual({
      monthsLess: 13,
      saved: 439.65,
    });
  });

  it('changes nothing without a little more', () => {
    expect(effectOfExtra(LOAN, { way: 'falling', extra: 0 })).toEqual({
      monthsLess: 0,
      saved: 0,
    });
  });
});
