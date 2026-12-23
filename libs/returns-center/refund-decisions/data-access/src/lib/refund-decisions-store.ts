import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { ClaimLoader } from '@marketplace/entities/claim/data-access';
import { Claim } from '@marketplace/entities/claim/model';
import { PaymentLoader } from '@marketplace/entities/payment/data-access';
import { Payment } from '@marketplace/entities/payment/model';

/** Finds what the refund decisions of a page show. */
@Service()
export class RefundDecisionsStore {
  private readonly paymentsLoader = inject(PaymentLoader);
  private readonly claimsLoader = inject(ClaimLoader);

  payments(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Payment> | undefined> {
    return this.paymentsLoader.list(request);
  }

  payment(id: () => string | undefined): ResourceRef<Payment | undefined> {
    return this.paymentsLoader.one(id);
  }

  claims(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Claim> | undefined> {
    return this.claimsLoader.list(request);
  }

  claim(id: () => string | undefined): ResourceRef<Claim | undefined> {
    return this.claimsLoader.one(id);
  }
}
