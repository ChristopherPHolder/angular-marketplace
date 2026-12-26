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
import { CompanyLoader } from '@marketplace/entities/company/data-access';

/** Proof that some purchases carry no tax. */
@Service()
export class TaxExemptionsStore extends KindStore<
  Certificate,
  CertificateDraft
> {
  protected readonly domain = 'organization/tax-exemptions';
  protected readonly loader = inject(CertificateLoader);
  protected readonly repository = inject(CertificateRepository);
  readonly companies = moreOf(CompanyLoader);
  readonly company = oneOf(CompanyLoader);
}
