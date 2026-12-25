import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Payment } from '@marketplace/entities/payment/model';
import { PaymentRepository } from './payment-repository';

/** Loads payments for a page, and follows what is asked for. */
@Service()
export class PaymentLoader extends KindLoader<Payment> {
  protected readonly repository = inject(PaymentRepository);
}
