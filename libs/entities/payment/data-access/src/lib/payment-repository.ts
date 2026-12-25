import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Payment,
  PaymentDraft,
  PAYMENT_KIND,
} from '@marketplace/entities/payment/model';

/** The payments of the current market, from our own backend. */
@Service()
export class PaymentRepository extends KindRepository<Payment, PaymentDraft> {
  readonly kind = PAYMENT_KIND;
}
