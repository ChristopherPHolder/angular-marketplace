import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  Certificate,
  CertificateDraft,
} from '@marketplace/entities/certificate/model';
import {
  CertificateLoader,
  CertificateRepository,
} from '@marketplace/entities/certificate/data-access';
import { SellerLoader } from '@marketplace/entities/seller/data-access';

/** Proving who you are before you get paid. */
@Service()
export class VerificationStore extends KindStore<
  Certificate,
  CertificateDraft
> {
  protected readonly domain = 'seller-success/verification';
  protected readonly loader = inject(CertificateLoader);
  protected readonly repository = inject(CertificateRepository);
  readonly sellers = moreOf(SellerLoader);
  readonly seller = oneOf(SellerLoader);
}
