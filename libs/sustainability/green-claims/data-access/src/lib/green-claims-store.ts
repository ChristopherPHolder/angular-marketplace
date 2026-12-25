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
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Saying only what we can prove. */
@Service()
export class GreenClaimsStore extends KindStore<Certificate, CertificateDraft> {
  protected readonly domain = 'sustainability/green-claims';
  protected readonly loader = inject(CertificateLoader);
  protected readonly repository = inject(CertificateRepository);
  protected override readonly moves = [
    'valid',
    'rejected',
    'expired',
    'revoked',
  ] as const;
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
