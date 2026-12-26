import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Payment, PaymentDraft } from '@marketplace/entities/payment/model';
import {
  PaymentLoader,
  PaymentRepository,
} from '@marketplace/entities/payment/data-access';
import { PaymentsStore } from '@marketplace/purchase/payments/data-access';

/** Money to give away. */
@Service()
export class GiftCardsStore extends KindStore<Payment, PaymentDraft> {
  protected readonly domain = 'purchase/gift-cards';
  protected readonly loader = inject(PaymentLoader);
  protected readonly repository = inject(PaymentRepository);
  protected override readonly always = { side: 'buying' } as const;
  protected override readonly leavesTracesIn = [inject(PaymentsStore)];
}
