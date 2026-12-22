import type { Payment } from '@marketplace/entities/payment/model';
import { Money, sumMoney } from '@marketplace/toolkit/money';

type Paid = Pick<Payment, 'status' | 'amount' | 'refunded'>;

/** What came back so far. Not every system says how much, when it was all of it. */
export function moneyBack({ status, amount, refunded }: Paid): Money {
  if (status === 'refunded') return refunded ?? amount;
  return refunded ?? { ...amount, amount: 0 };
}

/** What the seller kept, such as for the things that stayed. */
export function moneyKept(payment: Paid): Money {
  const { amount, currency } = payment.amount;
  const kept = Math.round((amount - moneyBack(payment).amount) * 100) / 100;
  return { amount: Math.max(0, kept), currency };
}

/** What came back together, one sum per currency. */
export function sumsBack(payments: readonly Paid[]): readonly Money[] {
  const sums = payments.map(moneyBack);
  const currencies = [...new Set(sums.map(({ currency }) => currency))];
  return currencies.map((currency) =>
    sumMoney(
      sums.filter((sum) => sum.currency === currency),
      currency,
    ),
  );
}
