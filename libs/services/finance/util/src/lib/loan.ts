/** What somebody borrows, and for how long. */
export interface Loan {
  readonly amount: number;
  readonly months: number;
  /** In percent a year, as a bank names it. */
  readonly interest: number;
}

export interface LoanCost {
  /** The same every month. The last payment makes up for the rounding. */
  readonly monthly: number;
  /** What the bank gets for it. */
  readonly cost: number;
  /** All payments together. */
  readonly total: number;
}

/**
 * What a loan costs that is paid back in equal parts, one at the end of every
 * month. Each part first pays the interest of that month, and the rest makes
 * the loan smaller.
 */
export function loanCost({ amount, months, interest }: Loan): LoanCost {
  const exact = amount / worthOfPayments(months, interest);
  const total = toCents(exact * months);
  return { monthly: toCents(exact), cost: toCents(total - amount), total };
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

/** What one unit a month is worth today. Without interest, simply all of them. */
function worthOfPayments(months: number, interest: number): number {
  const rate = interest / 1200;
  return rate ? (1 - (1 + rate) ** -months) / rate : months;
}

const toCents = (amount: number) => Math.round(amount * 100) / 100;
