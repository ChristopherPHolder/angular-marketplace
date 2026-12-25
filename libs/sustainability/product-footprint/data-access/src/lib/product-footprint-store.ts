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

/** What each product costs the climate. */
@Service()
export class ProductFootprintStore extends KindStore<
  Certificate,
  CertificateDraft
> {
  protected readonly domain = 'sustainability/product-footprint';
  protected readonly loader = inject(CertificateLoader);
  protected readonly repository = inject(CertificateRepository);
  protected override readonly moves = ['valid', 'expired'] as const;
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
