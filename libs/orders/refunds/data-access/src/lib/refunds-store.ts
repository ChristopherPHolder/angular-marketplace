import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Payment, PaymentDraft } from '@marketplace/entities/payment/model';
import {
  PaymentLoader,
  PaymentRepository,
} from '@marketplace/entities/payment/data-access';
import { OrderLoader } from '@marketplace/entities/order/data-access';

/** Getting money back. */
@Service()
export class RefundsStore extends KindStore<Payment, PaymentDraft> {
  protected readonly domain = 'orders/refunds';
  protected readonly loader = inject(PaymentLoader);
  protected readonly repository = inject(PaymentRepository);
  protected override readonly always = { side: 'buying' } as const;
  protected override readonly hears = ['refund.sent', 'return.checked'];
  readonly orders = moreOf(OrderLoader, { side: 'buying' });
  readonly order = oneOf(OrderLoader);
}
