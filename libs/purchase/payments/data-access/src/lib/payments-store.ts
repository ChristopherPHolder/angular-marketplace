import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Payment, PaymentDraft } from '@marketplace/entities/payment/model';
import {
  PaymentLoader,
  PaymentRepository,
} from '@marketplace/entities/payment/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** How somebody pays. */
@Service()
export class PaymentsStore extends KindStore<Payment, PaymentDraft> {
  protected readonly domain = 'purchase/payments';
  protected readonly loader = inject(PaymentLoader);
  protected readonly repository = inject(PaymentRepository);
  protected override readonly always = { side: 'buying' } as const;
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
