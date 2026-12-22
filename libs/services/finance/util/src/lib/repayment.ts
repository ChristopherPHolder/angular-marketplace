import type { Loan, LoanCost } from './loan';

/**
 * - `equal`: the same every month
 * - `falling`: the same part of the loan every month, and less interest each time
 * - `last-large`: little every month, and a large rest at the end
 */
export type RepaymentWay = 'equal' | 'falling' | 'last-large';

export interface RepaymentWish {
  readonly way?: RepaymentWay;
  /** On top, every month. */
  readonly extra?: number;
}

/** One month of a loan. Interest and repaid part add up to the payment. */
export interface Payment {
  /** From 1. */
  readonly month: number;
  readonly amount: number;
  readonly interest: number;
  readonly repaid: number;
  /** What is still owed afterwards. */
  readonly left: number;
}

export interface YearOfPayments extends Omit<Payment, 'month'> {
  /** From 1. */
  readonly year: number;
  readonly payments: readonly Payment[];
}

/** In percent of the loan, for `last-large`. */
export const LAST_PAYMENT = 30;

/**
 * Every payment of a loan, the way a bank keeps the account: each month it adds
 * the interest for what is still owed, rounds it to cents, and takes the
 * payment off. The last one settles whatever is left.
 */
export function repay(
  loan: Loan,
  { way = 'equal', extra = 0 }: RepaymentWish = {},
): readonly Payment[] {
  const { months, interest } = loan;
  const rate = interest / 1200;
  // Whole cents, so nothing gets lost in a sum of 420 of them.
  const agreed = agreedPayment(loan, way);
  const more = toCents(extra);
  const payments: Payment[] = [];
  let left = toCents(loan.amount);
  for (let month = 1; month <= months && left > 0; month++) {
    const due = Math.round(left * rate);
    const usual = agreed + (way === 'falling' ? due : 0) + more;
    const amount = month === months ? left + due : Math.min(usual, left + due);
    left -= amount - due;
    payments.push({
      month,
      amount: amount / 100,
      interest: due / 100,
      repaid: (amount - due) / 100,
      left: left / 100,
    });
  }
  return payments;
}

/** What it all comes to. */
export function costOf(payments: readonly Payment[]): LoanCost {
  const total = sumOf(payments, 'amount');
  return {
    monthly: payments[0]?.amount ?? 0,
    cost: sumOf(payments, 'interest'),
    total,
  };
}

/** The same, year by year. */
export function byYear(
  payments: readonly Payment[],
): readonly YearOfPayments[] {
  return Array.from({ length: Math.ceil(payments.length / 12) }, (_, index) => {
    const some = payments.slice(index * 12, (index + 1) * 12);
    return {
      year: index + 1,
      amount: sumOf(some, 'amount'),
      interest: sumOf(some, 'interest'),
      repaid: sumOf(some, 'repaid'),
      left: some[some.length - 1].left,
      payments: some,
    };
  });
}

/** What paying more changes. */
export interface EffectOfExtra {
  /** How many months less somebody pays. */
  readonly monthsLess: number;
  /** Interest nobody has to pay then. */
  readonly saved: number;
}

export function effectOfExtra(
  loan: Loan,
  { way, extra }: Required<RepaymentWish>,
): EffectOfExtra {
  const usual = repay(loan, { way });
  const faster = repay(loan, { way, extra });
  return {
    monthsLess: usual.length - faster.length,
    saved: (toCents(costOf(usual).cost) - toCents(costOf(faster).cost)) / 100,
  };
}

/**
 * What 1 a month is worth today: money that comes later is worth less. Without
 * interest it is simply all of it.
 */
export function worthOfPayments(months: number, interest: number): number {
  const rate = interest / 1200;
  return rate ? (1 - (1 + rate) ** -months) / rate : months;
}

/** In cents: the whole payment, or for `falling` only what makes the loan smaller. */
function agreedPayment(
  { amount, months, interest }: Loan,
  way: RepaymentWay,
): number {
  if (way === 'falling') return toCents(amount / months);
  const last = way === 'last-large' ? (amount * LAST_PAYMENT) / 100 : 0;
  const lastToday = last * (1 + interest / 1200) ** -months;
  return toCents((amount - lastToday) / worthOfPayments(months, interest));
}

function sumOf(
  payments: readonly Payment[],
  part: 'amount' | 'interest' | 'repaid',
): number {
  return (
    payments.reduce((sum, payment) => sum + toCents(payment[part]), 0) / 100
  );
}

const toCents = (amount: number) => Math.round(amount * 100);
