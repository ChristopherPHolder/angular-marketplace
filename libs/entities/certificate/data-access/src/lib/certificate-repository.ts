import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Certificate,
  CertificateDraft,
  CERTIFICATE_KIND,
} from '@marketplace/entities/certificate/model';

/** The certificates of the current market, from our own backend. */
@Service()
export class CertificateRepository extends KindRepository<
  Certificate,
  CertificateDraft
> {
  readonly kind = CERTIFICATE_KIND;
}
