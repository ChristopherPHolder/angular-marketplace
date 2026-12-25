import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Payment, PaymentDraft } from '@marketplace/entities/payment/model';
import {
  PaymentLoader,
  PaymentRepository,
} from '@marketplace/entities/payment/data-access';
import { PaymentsStore } from '@marketplace/purchase/payments/data-access';
import { OrderLoader } from '@marketplace/entities/order/data-access';

/** Money that waits until both sides are happy. */
@Service()
export class EscrowStore extends KindStore<Payment, PaymentDraft> {
  protected readonly domain = 'purchase/escrow';
  protected readonly loader = inject(PaymentLoader);
  protected readonly repository = inject(PaymentRepository);
  protected override readonly moves = ['refunded', 'disputed'] as const;
  protected override readonly always = { side: 'buying' } as const;
  protected override readonly leavesTracesIn = [inject(PaymentsStore)];
  readonly orders = moreOf(OrderLoader, { side: 'buying' });
  readonly order = oneOf(OrderLoader);
}
