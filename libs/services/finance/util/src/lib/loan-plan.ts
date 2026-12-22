import { LoanExample, compareLenders } from './lenders';
import { Loan, amountToBorrow } from './loan';
import { LoanWish } from './loan-wish';
import { Payment, RepaymentWay, RepaymentWish, repay } from './repayment';

/** Everything somebody chose about a loan. Texts and numbers only, so it fits into an address. */
export interface LoanChoice extends LoanWish, Required<RepaymentWish> {
  /** The name of a bank. Empty for whoever is the cheapest. */
  readonly lender: string;
}

export interface LoanPlan {
  /** Everybody who lends that much for that long, the cheapest first. */
  readonly examples: readonly LoanExample[];
  /** Whoever was chosen, or the cheapest. Undefined when nobody lends it. */
  readonly chosen: LoanExample | undefined;
  readonly loan: Loan;
  readonly payments: readonly Payment[];
}

/** From what somebody chose to every single payment. */
export function planLoan({
  price,
  down,
  months,
  lender,
  way,
  extra,
}: LoanChoice): LoanPlan {
  const amount = amountToBorrow(price, down);
  const examples = compareLenders({ amount, months });
  const chosen =
    examples.find((example) => example.lender.name === lender) ?? examples[0];
  const loan = { amount, months, interest: chosen?.lender.interest ?? 0 };
  return {
    examples,
    chosen,
    loan,
    payments: chosen ? repay(loan, { way, extra }) : [],
  };
}

const WAYS: readonly RepaymentWay[] = ['equal', 'falling', 'last-large'];

/** For what stands in an address, which can be anything. */
export function toRepaymentWay(text: string): RepaymentWay {
  return WAYS.find((way) => way === text) ?? 'equal';
}
