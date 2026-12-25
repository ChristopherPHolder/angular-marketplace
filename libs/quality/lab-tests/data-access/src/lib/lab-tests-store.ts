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
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** Tests done by laboratories. */
@Service()
export class LabTestsStore extends KindStore<Certificate, CertificateDraft> {
  protected readonly domain = 'quality/lab-tests';
  protected readonly loader = inject(CertificateLoader);
  protected readonly repository = inject(CertificateRepository);
  protected override readonly moves = ['valid', 'expired', 'rejected'] as const;
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
