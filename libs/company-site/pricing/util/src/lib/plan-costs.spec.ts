import { cheapestPlan, monthlyCost, salesUntilCheaper } from './plan-costs';

const START = { monthly: 0, percent: 10 };
const PLUS = { monthly: 30, yearly: 24, percent: 5, perSale: 0.5 };
const selling = { sales: 10, average: 50, paysYearly: false };

describe(monthlyCost, () => {
  it('adds up the plan and its part of every sale', () => {
    expect(monthlyCost(PLUS, selling)).toBe(60);
    expect(monthlyCost(PLUS, { ...selling, paysYearly: true })).toBe(54);
  });
});

describe(cheapestPlan, () => {
  it('depends on how much somebody sells', () => {
    expect(cheapestPlan([START, PLUS], selling)).toBe(START);
    expect(cheapestPlan([START, PLUS], { ...selling, sales: 40 })).toBe(PLUS);
  });

  it('never talks anybody into a larger plan that costs the same', () => {
    const same = { ...START };

    expect(cheapestPlan([START, same], selling)).toBe(START);
  });
});

describe(salesUntilCheaper, () => {
  it('says from which sale on the larger one pays off', () => {
    const from = salesUntilCheaper(START, PLUS, selling) ?? 0;

    const cost = (sales: number) =>
      [START, PLUS].map((plan) => monthlyCost(plan, { ...selling, sales }));
    const [startBefore, plusBefore] = cost(from - 1);
    const [startAfter, plusAfter] = cost(from);
    expect(plusBefore).toBeGreaterThanOrEqual(startBefore);
    expect(plusAfter).toBeLessThan(startAfter);
  });

  it('is nothing when it never does', () => {
    expect(
      salesUntilCheaper(
        PLUS,
        { monthly: 90, percent: 5 },
        { ...selling, average: 0 },
      ),
    ).toBe(121);
    expect(
      salesUntilCheaper(START, { monthly: 90, percent: 10 }, selling),
    ).toBeUndefined();
  });
});
