import { affordableMonthly, fitOf, leftOver } from './budget';

describe(affordableMonthly, () => {
  it('keeps some of what is left for the month itself', () => {
    expect(affordableMonthly({ income: 2800, costs: 1900, loans: 0 })).toBe(
      540,
    );
  });

  it('never takes more than a third or so of an income', () => {
    expect(affordableMonthly({ income: 4000, costs: 500, loans: 150 })).toBe(
      1250,
    );
  });

  it('is nothing when nothing is left', () => {
    expect(affordableMonthly({ income: 1500, costs: 1600, loans: 100 })).toBe(
      0,
    );
  });
});

describe(fitOf, () => {
  const household = { income: 2800, costs: 1900, loans: 0 };

  it.each([
    [540, 'easy'],
    [700, 'tight'],
    [800, 'too-much'],
  ] as const)('says that %d a month is %s', (monthly, fit) => {
    expect(leftOver(household)).toBe(900);
    expect(fitOf(monthly, household)).toBe(fit);
  });
});
