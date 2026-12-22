import { progressOf, restOf } from './loan-progress';
import { repay } from './repayment';

const LOAN = { amount: 1200, months: 12, interest: 0 };
const PAYMENTS = repay(LOAN);

describe(progressOf, () => {
  it('counts a payment on the day it is due', () => {
    expect(progressOf(PAYMENTS, '2026-01-31', '2026-02-27').paid).toBe(1);
    expect(progressOf(PAYMENTS, '2026-01-31', '2026-02-28')).toEqual({
      paid: 2,
      left: 1000,
      next: { day: '2026-03-31', amount: 100 },
      end: '2026-12-31',
    });
  });

  it('owes everything before the first payment', () => {
    expect(progressOf(PAYMENTS, '2026-05-01', '2026-04-10')).toMatchObject({
      paid: 0,
      left: 1200,
      next: { day: '2026-05-01', amount: 100 },
    });
  });

  it('has nothing coming once it is paid', () => {
    expect(progressOf(PAYMENTS, '2024-01-01', '2026-04-10')).toEqual({
      paid: 12,
      left: 0,
      next: undefined,
      end: '2024-12-01',
    });
  });
});

describe(restOf, () => {
  it('is a smaller loan for a shorter time', () => {
    const progress = progressOf(PAYMENTS, '2026-01-31', '2026-02-28');

    expect(restOf(LOAN, progress)).toEqual({
      amount: 1000,
      months: 10,
      interest: 0,
    });
  });
});
