import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Payment, PaymentDraft } from '@marketplace/entities/payment/model';
import {
  PaymentLoader,
  PaymentRepository,
} from '@marketplace/entities/payment/data-access';
import { OrderAdminStore } from '@marketplace/operations/order-admin/data-access';
import { PayoutLoader } from '@marketplace/entities/payout/data-access';

/** Looking into payments. */
@Service()
export class PaymentAdminStore extends KindStore<Payment, PaymentDraft> {
  protected readonly domain = 'operations/payment-admin';
  protected readonly loader = inject(PaymentLoader);
  protected readonly repository = inject(PaymentRepository);
  protected override readonly moves = [
    'paid',
    'refunded',
    'cancelled',
  ] as const;
  protected override readonly leavesTracesIn = [inject(OrderAdminStore)];
  protected override readonly tells = [
    {
      on: 'paid',
      topic: 'payout.sent',
      text: 'Payment {what} went out',
      value: 'reference',
      tone: 'success',
    },
  ] as const;
  readonly payouts = moreOf(PayoutLoader);
  readonly payout = oneOf(PayoutLoader);
}
