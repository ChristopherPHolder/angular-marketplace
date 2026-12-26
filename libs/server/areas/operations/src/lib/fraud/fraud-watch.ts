import { Clock, DateTime, Effect } from 'effect';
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
import { KeptData } from '@marketplace/server/storage';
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
  readonly now: number;
  readonly payments: readonly Payment[];
  readonly users: ReadonlyMap<string, User>;
  readonly facts: ReadonlyMap<string, PaymentFacts>;
  readonly things: ThingsOfAccounts;
}

/** What one market knows about fraud: its rules, and what was decided so far. */
export const makeFraudWatch = ({ name, data }: AreaMarket) =>
  Effect.map(KeptData, (kept) => {
    const own = `${name}/operations/fraud`;
    const written = kept.records<FraudRules>(`${own}-rules`);
    const decisions = kept.records<NonNullable<FraudFile['decided']>>(
      `${own}-decisions`,
    );
    const takers = kept.records<Person>(`${own}-takers`);
    const rulesNow = () => written.get('rules') ?? FRAUD_RULES_DEFAULTS;

    const score = (
      payments: readonly Payment[],
      { facts }: Known,
    ): readonly ScoredPayment[] => {
      const rules = rulesNow();
      return payments.flatMap((payment) => {
        const known = facts.get(payment.id);
        return known ? [{ payment, ...scoreOf(known, rules) }] : [];
      });
    };

    const caseOf = (
      id: string,
      payments: readonly Payment[],
      known: Known,
      always = false,
    ): FraudCase | undefined => {
      const rules = rulesNow();
      const user = known.users.get(id);
      const recent = payments.filter(
        ({ createdAt }) => known.now - Date.parse(createdAt) < RECENT,
      );
      const scored = score(recent.length || !always ? recent : payments, known);
      const [worst] = [...scored].sort((a, b) => b.score - a.score);
      const last = scored[0]?.payment;
      if (!user || !worst || !last) return undefined;

      const decided = decisions.get(id);
      // What came after somebody looked is something new.
      const isNew = scored.some(
        ({ score, payment }) =>
          score >= rules.lookFrom &&
          (!decided || payment.createdAt > decided.at),
      );
      const status =
        user.status === 'blocked'
          ? 'blocked'
          : isNew
            ? 'open'
            : STATUS_AFTER[decided?.verdict ?? 'fine'];
      if (!always && !decided && !isNew) return undefined;

      const taker = takers.get(id);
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
                score >= rules.lookFrom && PAYMENT_KIND.isOpen(payment),
            )
            .map(({ payment }) => payment.amount),
          last.amount.currency,
        ),
        lastPaymentAt: last.createdAt,
        handledById: taker?.id,
        handledByName: taker?.name,
      };
    };

    const look = Effect.fn('FraudWatch.look')(function* () {
      const all = <T>(kind: string) =>
        Effect.map(
          data.all(kind),
          (items) => items as readonly unknown[] as readonly T[],
        );
      const [found, people, orders, addresses] = yield* Effect.all(
        [
          all<Payment>('payment'),
          all<User>('user'),
          all<Order>('order'),
          all<Address>('address'),
        ],
        { concurrency: 'unbounded' },
      );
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
        now: yield* Clock.currentTimeMillis,
        payments,
        users,
        things,
        facts: factsOfPayments(
          payments,
          users,
          indexBy(orders, ({ id }) => id),
          things,
        ),
      } satisfies Known;
    });

    return {
      /** The worst first. */
      cases: Effect.map(look(), (known): readonly FraudCase[] => {
        const byPayer = groupBy(known.payments, ({ payerId }) => payerId);
        return [...byPayer]
          .flatMap(([id, payments]) => caseOf(id, payments, known) ?? [])
          .sort((a, b) => b.score - a.score);
      }),

      /** Also for somebody our rules say nothing about, as long as they pay here. */
      file: (id: string) =>
        Effect.map(look(), (known): FraudFile | undefined => {
          const user = known.users.get(id);
          const payments = known.payments.filter(
            ({ payerId }) => payerId === id,
          );
          const found = caseOf(id, payments, known, true);
          if (!user || !found) return undefined;
          return {
            ...found,
            email: user.email,
            city: user.city,
            payments: score(payments, known),
            connections: known.things.around(id, known.users),
            decided: decisions.get(id),
          };
        }),

      past: Effect.map(
        look(),
        ({ payments, users, facts }): readonly PastPayment[] =>
          payments.slice(0, MOST_PAST).flatMap((payment) => {
            const known = facts.get(payment.id);
            return known
              ? [
                  {
                    id: payment.id,
                    reference: payment.reference,
                    payerName:
                      users.get(payment.payerId)?.name ?? payment.payerId,
                    facts: known,
                    wentWrong:
                      payment.status === 'disputed' ||
                      payment.status === 'failed',
                  },
                ]
              : [];
          }),
      ),

      rules: Effect.sync(rulesNow),
      changeRules: (next: FraudRules) =>
        Effect.sync(() => written.set('rules', next)),

      take: (id: string, by: Person) => Effect.sync(() => takers.set(id, by)),
      giveBack: (id: string) => Effect.sync(() => takers.delete(id)),
      takenBy: (id: string) => Effect.sync(() => takers.get(id)),

      settle: (id: string, decision: FraudDecision, by: Person) =>
        Effect.map(rightNow, (at) => {
          decisions.set(id, { ...decision, byName: by.name, at });
          takers.delete(id);
        }),
    };
  });

const rightNow = Effect.map(DateTime.now, DateTime.formatIso);
