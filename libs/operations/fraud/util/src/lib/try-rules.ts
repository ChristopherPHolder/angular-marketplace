import { FraudRules, scoreOf } from './fraud-rules';
import { PaymentFacts } from './payment-facts';

/** A payment from before, and how it ended. */
export interface PastPayment {
  readonly id: string;
  readonly reference: string;
  readonly payerName: string;
  readonly facts: PaymentFacts;
  /** It was taken back by the bank, or never worked. */
  readonly wentWrong: boolean;
}

/** What rules would have done. */
export interface RulesTrial {
  readonly payments: number;
  /** So many somebody would have had to look at. */
  readonly found: number;
  /** Of those that went wrong. */
  readonly caught: number;
  readonly missed: number;
  /** Nothing was wrong with them. */
  readonly falseAlarms: number;
  /** In whole units: what the caught ones were worth. */
  readonly saved: number;
  /** How many each rule found, by its id. */
  readonly hits: ReadonlyMap<string, number>;
  /** Found by these rules and not by the others, the worst first. */
  readonly news: readonly (PastPayment & { readonly score: number })[];
}

/** Tries rules on what happened before, next to those that count now. */
export function tryRules(
  past: readonly PastPayment[],
  rules: FraudRules,
  before: FraudRules,
): RulesTrial {
  const all = past.map((payment) => ({
    ...payment,
    ...scoreOf(payment.facts, rules),
    wasFound: scoreOf(payment.facts, before).score >= before.lookFrom,
  }));
  const found = all.filter(({ score }) => score >= rules.lookFrom);
  const caught = found.filter(({ wentWrong }) => wentWrong);
  const wrong = past.filter(({ wentWrong }) => wentWrong);
  return {
    payments: past.length,
    found: found.length,
    caught: caught.length,
    missed: wrong.length - caught.length,
    falseAlarms: found.length - caught.length,
    saved: caught.reduce((sum, { facts }) => sum + facts.amount, 0),
    hits: new Map(
      rules.rules.map(({ id }) => [
        id,
        all.filter(({ hits }) => hits.some((hit) => hit.id === id)).length,
      ]),
    ),
    news: found
      .filter(({ wasFound }) => !wasFound)
      .sort((a, b) => b.score - a.score),
  };
}
