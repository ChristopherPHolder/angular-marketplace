import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance, pursesOf } from '@marketplace/sources/made-up/world';
import type { Payment } from '@marketplace/entities/payment/model';

/** Without what is worked out each time: names that follow from the rest. */
export type PaymentRecord = Omit<Payment, 'orderName' | 'payerName'>;

const STATUS = {
  placed: 'pending',
  paid: 'paid',
  preparing: 'paid',
  ready: 'paid',
  shipped: 'paid',
  delivered: 'paid',
  returned: 'refunded',
  cancelled: 'cancelled',
} as const;
const SHOWN = {
  wallet: 'Wallet',
  installments: 'Four payments',
  'gift-card': 'Gift card',
};

/** Payments on the first day, the same ones every time the server starts. */
export function makePayments(
  demo: DemoStart,
  chance: Chance,
): readonly PaymentRecord[] {
  const orders = demo.world.orders.slice(0, 110);
  const purseOf = pursesOf(orders.map(({ buyerId }) => buyerId));
  return orders.map(
    ({ id, number, buyerId, status, total, placedAt }, index) => {
      const method = chance.weighted({
        card: 6,
        wallet: 3,
        'bank-transfer': 2,
        installments: 1,
        'gift-card': 1,
      });
      const { digits, isStolen } = purseOf(buyerId);
      const shown = {
        ...SHOWN,
        card: `Card ending in ${digits}`,
        'bank-transfer': `Account ending in ${digits}`,
      };
      const wasFine = STATUS[status];
      // Whoever the card belongs to had some of it taken back.
      const state =
        wasFine === 'paid' && (isStolen || index % 29 === 11)
          ? ('disputed' as const)
          : wasFine;
      const isPartly = state === 'paid' && index % 17 === 0;
      return {
        id: `demo:${index + 1}`,
        status: isPartly ? ('partly-refunded' as const) : state,
        reference: `P-${number}`,
        orderId: id,
        payerId: buyerId,
        purpose: 'order' as const,
        amount: total,
        refunded:
          state === 'refunded'
            ? total
            : isPartly
              ? demo.money(total.amount / 4)
              : undefined,
        method,
        methodText: shown[method],
        risk: isStolen ? 88 : Math.round(chance.mostlyLow(0, 95)),
        createdAt: placedAt,
        settledAt:
          state === 'pending' || state === 'cancelled' ? undefined : placedAt,
      };
    },
  );
}
