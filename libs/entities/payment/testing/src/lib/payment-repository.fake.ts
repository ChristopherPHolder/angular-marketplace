import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { PaymentRepository } from '@marketplace/entities/payment/data-access';
import {
  Payment,
  PaymentDraft,
  PAYMENT_KIND,
} from '@marketplace/entities/payment/model';
import { paymentMother } from './payment.mother';

/** Keeps payments in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class PaymentRepositoryFake extends KindRepositoryFake<
  Payment,
  PaymentDraft
> {
  readonly kind = PAYMENT_KIND;
  protected readonly mother = paymentMother;
}

export function providePaymentRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    PaymentRepositoryFake,
    { provide: PaymentRepository, useExisting: PaymentRepositoryFake },
  ]);
}
