import { compareLenders } from './lenders';

describe(compareLenders, () => {
  it('has the cheapest first, with what each of them costs', () => {
    expect(
      compareLenders({ amount: 16_000, months: 48 }).map(
        ({ lender, monthly, cost, effectiveInterest }) => [
          lender.name,
          monthly,
          cost,
          effectiveInterest,
        ],
      ),
    ).toEqual([
      ['Quarrystone Bank', 367.74, 1651.73, 5.01],
      ['Fairlane Finance', 371.37, 1825.99, 5.54],
      ['Wrenfield Savings', 377.23, 2107.01, 6.38],
    ]);
  });

  it('leaves out who does not lend for that long', () => {
    expect(namesFor({ amount: 16_000, months: 96 })).toEqual([
      'Wrenfield Savings',
    ]);
  });

  it('knows others for a home', () => {
    expect(namesFor({ amount: 360_000, months: 360 })).toEqual([
      'Tallowmere Home Loans',
      'Oldbridge Mutual',
    ]);
  });

  it('finds nobody for very little', () => {
    expect(namesFor({ amount: 80, months: 12 })).toEqual([]);
  });

  function namesFor(asked: Parameters<typeof compareLenders>[0]) {
    return compareLenders(asked).map(({ lender }) => lender.name);
  }
});
