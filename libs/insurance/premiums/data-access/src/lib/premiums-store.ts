import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { CoverLoader } from '@marketplace/entities/cover/data-access';
import { Cover } from '@marketplace/entities/cover/model';
import { PaymentLoader } from '@marketplace/entities/payment/data-access';
import { Payment } from '@marketplace/entities/payment/model';

/** Finds what the premiums of a page show. */
@Service()
export class PremiumsStore {
  private readonly paymentsLoader = inject(PaymentLoader);
  private readonly coversLoader = inject(CoverLoader);

  payments(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Payment> | undefined> {
    return this.paymentsLoader.list(request);
  }

  payment(id: () => string | undefined): ResourceRef<Payment | undefined> {
    return this.paymentsLoader.one(id);
  }

  covers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Cover> | undefined> {
    return this.coversLoader.list(request);
  }

  cover(id: () => string | undefined): ResourceRef<Cover | undefined> {
    return this.coversLoader.one(id);
  }
}
