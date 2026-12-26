import {
  between,
  daysFromStart,
  euros,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';

import type { Payment } from '@marketplace/entities/payment/model';

/** Believable payments, the same every time. In a list every one is different. */
export const paymentMother = motherOf<Payment>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(
    [
      'paid',
      'pending',
      'authorized',
      'partly-refunded',
      'refunded',
      'disputed',
      'failed',
      'cancelled',
    ] as const,
    n,
  ),
  reference: numbered(['P-88120', 'P-88431'], n),
  orderId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
  orderName:
    n % 4 === 3 ? undefined : pick(['A-10234', 'A-10587', 'A-11002'], n),
  payerId: `demo:${(n % 7) + 1}`,
  payerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  purpose: pick(
    ['order', 'deposit', 'subscription', 'gift-card', 'auction'] as const,
    n,
  ),
  amount: euros(between(10, 900, n)),
  refunded: n % 4 === 3 ? undefined : euros(between(5, 50, n)),
  method: pick(
    ['card', 'bank-transfer', 'wallet', 'gift-card', 'installments'] as const,
    n,
  ),
  methodText: pick(['Card ending in 4242', 'Account ending in 881'], n),
  risk: between(0, 95, n),
  createdAt: daysFromStart(between(-300, 0, n)),
  settledAt: n % 4 === 3 ? undefined : daysFromStart(between(-200, 0, n)),
}));
