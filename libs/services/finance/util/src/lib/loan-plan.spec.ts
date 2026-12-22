import { LoanChoice, planLoan, toRepaymentWay } from './loan-plan';

const CHOICE: LoanChoice = {
  price: 15_000,
  down: 3000,
  months: 12,
  lender: '',
  way: 'equal',
  extra: 0,
};

describe(planLoan, () => {
  it('takes the cheapest until somebody chooses another one', () => {
    expect(planLoan(CHOICE).chosen?.lender.name).toBe('Quarrystone Bank');
    expect(
      planLoan({ ...CHOICE, lender: 'Fairlane Finance' }).loan,
    ).toMatchObject({ amount: 12_000, interest: 5.4 });
  });

  it('goes back to the cheapest when the chosen one can’t lend that any more', () => {
    const plan = planLoan({
      ...CHOICE,
      months: 96,
      lender: 'Quarrystone Bank',
    });

    expect(plan.chosen?.lender.name).toBe('Wrenfield Savings');
  });

  it('has nothing to pay when nobody lends it', () => {
    const plan = planLoan({ ...CHOICE, price: 200, down: 0 });

    expect(plan).toMatchObject({ chosen: undefined, payments: [] });
  });
});

describe(toRepaymentWay, () => {
  it('knows three ways, and takes the usual one for anything else', () => {
    expect(toRepaymentWay('falling')).toBe('falling');
    expect(toRepaymentWay('whenever')).toBe('equal');
  });
});
