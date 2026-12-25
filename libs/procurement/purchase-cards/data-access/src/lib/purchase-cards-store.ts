import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Payment, PaymentDraft } from '@marketplace/entities/payment/model';
import {
  PaymentLoader,
  PaymentRepository,
} from '@marketplace/entities/payment/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Company cards for small purchases. */
@Service()
export class PurchaseCardsStore extends KindStore<Payment, PaymentDraft> {
  protected readonly domain = 'procurement/purchase-cards';
  protected readonly loader = inject(PaymentLoader);
  protected readonly repository = inject(PaymentRepository);
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
