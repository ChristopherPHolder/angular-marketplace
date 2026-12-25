import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Payment, PaymentDraft } from '@marketplace/entities/payment/model';
import {
  PaymentLoader,
  PaymentRepository,
} from '@marketplace/entities/payment/data-access';
import { RentalLoader } from '@marketplace/entities/rental/data-access';

/** Money held until the asset is back and well. */
@Service()
export class DepositsStore extends KindStore<Payment, PaymentDraft> {
  protected readonly domain = 'rentals/deposits';
  protected readonly loader = inject(PaymentLoader);
  protected readonly repository = inject(PaymentRepository);
  protected override readonly moves = ['refunded', 'paid'] as const;
  readonly rentals = moreOf(RentalLoader);
  readonly rental = oneOf(RentalLoader);
}
