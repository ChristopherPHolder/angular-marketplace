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
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Making sure the renter may drive or operate it. */
@Service()
export class RenterChecksStore extends KindStore<
  Certificate,
  CertificateDraft
> {
  protected readonly domain = 'rentals/renter-checks';
  protected readonly loader = inject(CertificateLoader);
  protected readonly repository = inject(CertificateRepository);
  protected override readonly moves = ['valid', 'rejected', 'expired'] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
