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
import { CoverLoader } from '@marketplace/entities/cover/data-access';

/** Papers that prove somebody is covered. */
@Service()
export class CertificatesOfCoverStore extends KindStore<
  Certificate,
  CertificateDraft
> {
  protected readonly domain = 'insurance/certificates-of-cover';
  protected readonly loader = inject(CertificateLoader);
  protected readonly repository = inject(CertificateRepository);
  readonly covers = moreOf(CoverLoader);
  readonly cover = oneOf(CoverLoader);
}
