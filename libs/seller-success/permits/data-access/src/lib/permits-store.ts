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
import { CategoryLoader } from '@marketplace/entities/category/data-access';

/** Permission to sell in protected categories. */
@Service()
export class PermitsStore extends KindStore<Certificate, CertificateDraft> {
  protected readonly domain = 'seller-success/permits';
  protected readonly loader = inject(CertificateLoader);
  protected readonly repository = inject(CertificateRepository);
  readonly categories = moreOf(CategoryLoader);
  readonly category = oneOf(CategoryLoader);
}
