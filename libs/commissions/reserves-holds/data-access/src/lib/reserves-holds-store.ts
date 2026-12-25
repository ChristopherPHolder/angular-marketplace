import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Payment, PaymentDraft } from '@marketplace/entities/payment/model';
import {
  PaymentLoader,
  PaymentRepository,
} from '@marketplace/entities/payment/data-access';
import { SellerLoader } from '@marketplace/entities/seller/data-access';

/** Money kept back for returns and disputes. */
@Service()
export class ReservesHoldsStore extends KindStore<Payment, PaymentDraft> {
  protected readonly domain = 'commissions/reserves-holds';
  protected readonly loader = inject(PaymentLoader);
  protected readonly repository = inject(PaymentRepository);
  protected override readonly moves = ['disputed'] as const;
  readonly sellers = moreOf(SellerLoader);
  readonly seller = oneOf(SellerLoader);
}
