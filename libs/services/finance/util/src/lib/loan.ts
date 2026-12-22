import { costOf, repay, worthOfPayments } from './repayment';

/** What somebody borrows, and for how long. */
export interface Loan {
  readonly amount: number;
  readonly months: number;
  /** In percent a year, as a bank names it. */
  readonly interest: number;
}

export interface LoanCost {
  /** The first one. In equal parts they are all like it, and the last one settles a few cents. */
  readonly monthly: number;
  /** What the bank gets for it. */
  readonly cost: number;
  /** All payments together. */
  readonly total: number;
}

/** What a loan costs that is paid back in equal parts, one at the end of every month. */
export function loanCost(loan: Loan): LoanCost {
  return costOf(repay(loan));
}

/**
 * How much somebody can borrow for what they can pay a month: `loanCost()` the
 * other way around. In whole units, and never more than the payments cover.
 */
export function loanFor({
  monthly,
  months,
  interest,
}: Omit<Loan, 'amount'> & { readonly monthly: number }): number {
  return Math.floor(monthly * worthOfPayments(months, interest));
}

/**
 * What a year really costs, in percent. Interest is paid every month, so it
 * comes to a little more than what the bank names. This is the number to
 * compare offers by.
 */
export function effectiveInterest(interest: number): number {
  return toCents(((1 + interest / 1200) ** 12 - 1) * 100);
}

/** What is left to borrow. */
export function amountToBorrow(price: number, downPayment: number): number {
  return Math.max(0, price - downPayment);
}

const toCents = (amount: number) => Math.round(amount * 100) / 100;
