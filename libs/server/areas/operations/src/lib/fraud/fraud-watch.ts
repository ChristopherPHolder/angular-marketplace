import { Address } from '@marketplace/entities/address/model';
import { Order } from '@marketplace/entities/order/model';
import { Payment, PAYMENT_KIND } from '@marketplace/entities/payment/model';
import { User } from '@marketplace/entities/user/model';
import {
  FRAUD_RULES_DEFAULTS,
  FraudCase,
  FraudDecision,
  FraudFile,
  FraudRules,
  PastPayment,
  PaymentFacts,
  STATUS_AFTER,
  ScoredPayment,
  ThingsOfAccounts,
  factsOfPayments,
  scoreOf,
} from '@marketplace/operations/fraud/util';
import { AreaMarket } from '@marketplace/server/plugins';
import { groupBy, indexBy } from '@marketplace/toolkit/collections';
import { sumMoney } from '@marketplace/toolkit/money';

const DAY = 86_400_000;
/** What is older doesn't open a case anymore. */
const RECENT = 90 * DAY;
/** Enough to see what rules do. */
const MOST_PAST = 1000;

interface Person {
  readonly id: string;
  readonly name: string;
}

interface Known {
  readonly payments: readonly Payment[];
  readonly users: ReadonlyMap<string, User>;
  readonly facts: ReadonlyMap<string, PaymentFacts>;
  readonly things: ThingsOfAccounts;
}

/** What one market knows about fraud: its rules, and what was decided so far. */
export class FraudWatch {
  rules: FraudRules = FRAUD_RULES_DEFAULTS;
  private readonly decisions = new Map<
    string,
    NonNullable<FraudFile['decided']>
  >();
  private readonly takers = new Map<string, Person>();

  constructor(
    private readonly data: AreaMarket['data'],
    private readonly now: () => number = Date.now,
  ) {}

  /** The worst first. */
  async cases(): Promise<readonly FraudCase[]> {
    const known = await this.look();
    const byPayer = groupBy(known.payments, ({ payerId }) => payerId);
    return [...byPayer]
      .flatMap(([id, payments]) => this.caseOf(id, payments, known) ?? [])
      .sort((a, b) => b.score - a.score);
  }

  /** Also for somebody our rules say nothing about, as long as they pay here. */
  async file(id: string): Promise<FraudFile | undefined> {
    const known = await this.look();
    const user = known.users.get(id);
    const payments = known.payments.filter(({ payerId }) => payerId === id);
    const found = this.caseOf(id, payments, known, true);
    if (!user || !found) return undefined;
    return {
      ...found,
      email: user.email,
      city: user.city,
      payments: this.score(payments, known),
      connections: known.things.around(id, known.users),
      decided: this.decisions.get(id),
    };
  }

  async past(): Promise<readonly PastPayment[]> {
    const { payments, users, facts } = await this.look();
    return payments.slice(0, MOST_PAST).flatMap((payment) => {
      const known = facts.get(payment.id);
      return known
        ? [
            {
              id: payment.id,
              reference: payment.reference,
              payerName: users.get(payment.payerId)?.name ?? payment.payerId,
              facts: known,
              wentWrong:
                payment.status === 'disputed' || payment.status === 'failed',
            },
          ]
        : [];
    });
  }

  take(id: string, by: Person): void {
    this.takers.set(id, by);
  }

  giveBack(id: string): void {
    this.takers.delete(id);
  }

  takenBy(id: string): Person | undefined {
    return this.takers.get(id);
  }

  settle(id: string, decision: FraudDecision, by: Person): void {
    const at = new Date(this.now()).toISOString();
    this.decisions.set(id, { ...decision, byName: by.name, at });
    this.takers.delete(id);
  }

  private caseOf(
    id: string,
    payments: readonly Payment[],
    known: Known,
    always = false,
  ): FraudCase | undefined {
    const user = known.users.get(id);
    const recent = payments.filter(
      ({ createdAt }) => this.now() - Date.parse(createdAt) < RECENT,
    );
    const scored = this.score(
      recent.length || !always ? recent : payments,
      known,
    );
    const [worst] = [...scored].sort((a, b) => b.score - a.score);
    const last = scored[0]?.payment;
    if (!user || !worst || !last) return undefined;

    const decided = this.decisions.get(id);
    // What came after somebody looked is something new.
    const isNew = scored.some(
      ({ score, payment }) =>
        score >= this.rules.lookFrom &&
        (!decided || payment.createdAt > decided.at),
    );
    const status =
      user.status === 'blocked'
        ? 'blocked'
        : isNew
          ? 'open'
          : STATUS_AFTER[decided?.verdict ?? 'fine'];
    if (!always && !decided && !isNew) return undefined;

    const taker = this.takers.get(id);
    return {
      id,
      name: user.name,
      status,
      verified: user.verified,
      joinedAt: user.joinedAt,
      score: worst.score,
      hits: worst.hits,
      atStake: sumMoney(
        scored
          .filter(
            ({ score, payment }) =>
              score >= this.rules.lookFrom && PAYMENT_KIND.isOpen(payment),
          )
          .map(({ payment }) => payment.amount),
        last.amount.currency,
      ),
      lastPaymentAt: last.createdAt,
      handledById: taker?.id,
      handledByName: taker?.name,
    };
  }

  private score(
    payments: readonly Payment[],
    { facts }: Known,
  ): readonly ScoredPayment[] {
    return payments.flatMap((payment) => {
      const known = facts.get(payment.id);
      return known ? [{ payment, ...scoreOf(known, this.rules) }] : [];
    });
  }

  private async look(): Promise<Known> {
    const all = async <T>(kind: string) =>
      (await this.data.all(kind)) as unknown as readonly T[];
    const [found, people, orders, addresses] = await Promise.all([
      all<Payment>('payment'),
      all<User>('user'),
      all<Order>('order'),
      all<Address>('address'),
    ]);
    const payments = [...found].sort(
      (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
    );
    const users = indexBy(people, ({ id }) => id);
    const things = new ThingsOfAccounts({
      users: people,
      payments,
      orders,
      addresses,
    });
    return {
      payments,
      users,
      things,
      facts: factsOfPayments(
        payments,
        users,
        indexBy(orders, ({ id }) => id),
        things,
      ),
    };
  }
}
