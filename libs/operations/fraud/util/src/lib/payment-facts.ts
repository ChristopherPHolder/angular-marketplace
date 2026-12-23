import { Order } from '@marketplace/entities/order/model';
import { Payment } from '@marketplace/entities/payment/model';
import { User } from '@marketplace/entities/user/model';
import { groupBy } from '@marketplace/toolkit/collections';
import { ThingsOfAccounts, meansOf } from './connections';

/** What was known the moment somebody paid. Rules decide with nothing else. */
export interface PaymentFacts {
  /** In whole units of the market's currency. */
  readonly amount: number;
  readonly method: string;
  /** From 0 to 100, by whoever moves the money. */
  readonly risk: number;
  /** How many days before they had joined. */
  readonly accountAge: number;
  readonly verified: 'yes' | 'no';
  /** How many times they paid within a day, with this one. */
  readonly paymentsToday: number;
  /** How many of their earlier payments didn't work. */
  readonly failedBefore: number;
  /** So many times what they usually pay. 1 for the first one. */
  readonly timesUsual: number;
  /** Other accounts that paid with the same card or bank account. */
  readonly sharedMeans: number;
  /** Other accounts that have something sent to the same address. */
  readonly sharedAddress: number;
}

const DAY = 86_400_000;

/** @param payments all of them: what is unusual only shows next to the others. */
export function factsOfPayments(
  payments: readonly Payment[],
  users: ReadonlyMap<string, User>,
  orders: ReadonlyMap<string, Order>,
  things: ThingsOfAccounts,
): ReadonlyMap<string, PaymentFacts> {
  const byPayer = groupBy(payments, ({ payerId }) => payerId);
  return new Map(
    [...byPayer].flatMap(([payerId, unsorted]) => {
      const theirs = [...unsorted].sort((a, b) => timeOf(a) - timeOf(b));
      return theirs.map((payment, index) => {
        const before = theirs.slice(0, index);
        const user = users.get(payerId);
        const order = orders.get(payment.orderId ?? '');
        const facts: PaymentFacts = {
          amount: payment.amount.amount,
          method: payment.method,
          risk: payment.risk,
          accountAge: user ? daysBetween(user.joinedAt, payment) : 0,
          verified: user?.verified ? 'yes' : 'no',
          paymentsToday:
            before.filter((one) => timeOf(payment) - timeOf(one) < DAY).length +
            1,
          failedBefore: before.filter(({ status }) => status === 'failed')
            .length,
          timesUsual: timesUsual(payment, before),
          sharedMeans: things.othersWith(payerId, meansOf(payment)),
          sharedAddress: things.othersWith(payerId, order?.addressId),
        };
        return [payment.id, facts] as const;
      });
    }),
  );
}

const timeOf = ({ createdAt }: Payment): number => Date.parse(createdAt);

const daysBetween = (joinedAt: string, payment: Payment): number =>
  Math.max(0, Math.floor((timeOf(payment) - Date.parse(joinedAt)) / DAY));

/** Compared with the one in the middle, so a single large one doesn't count for much. */
function timesUsual({ amount }: Payment, before: readonly Payment[]): number {
  const amounts = before.map((one) => one.amount.amount).sort((a, b) => a - b);
  const usual = amounts[Math.floor(amounts.length / 2)];
  return usual ? Math.round((amount.amount / usual) * 10) / 10 : 1;
}
