import { Day, addMonths } from '@marketplace/toolkit/dates';
import { Loan } from './loan';
import { Payment } from './repayment';

/** How far somebody is with paying back. */
export interface LoanProgress {
  /** How many payments are done. */
  readonly paid: number;
  /** What is still owed. */
  readonly left: number;
  /** Nothing once it is all paid. */
  readonly next: { readonly day: Day; readonly amount: number } | undefined;
  /** The day of the last payment. */
  readonly end: Day;
}

/** @param first the day of the first payment. The others follow on the same day of each month. */
export function progressOf(
  payments: readonly Payment[],
  first: Day,
  today: Day,
): LoanProgress {
  const dayOf = (month: number) => addMonths(first, month - 1);
  const coming = payments.find(({ month }) => dayOf(month) > today);
  const paid = coming ? coming.month - 1 : payments.length;
  const start = payments.at(0);
  return {
    paid,
    left: paid
      ? payments[paid - 1].left
      : start
        ? start.left + start.repaid
        : 0,
    next: coming && { day: dayOf(coming.month), amount: coming.amount },
    end: dayOf(Math.max(1, payments.length)),
  };
}

/** What is left of a loan, as a loan of its own: for thinking about what comes. */
export function restOf(loan: Loan, { paid, left }: LoanProgress): Loan {
  return { ...loan, amount: left, months: loan.months - paid };
}
