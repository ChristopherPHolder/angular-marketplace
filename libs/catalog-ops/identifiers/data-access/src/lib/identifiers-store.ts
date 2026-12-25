import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Item, ItemDraft } from '@marketplace/entities/item/model';
import {
  ItemLoader,
  ItemRepository,
} from '@marketplace/entities/item/data-access';
import { CertificateLoader } from '@marketplace/entities/certificate/data-access';

/** Barcodes and numbers that name products. */
@Service()
export class IdentifiersStore extends KindStore<Item, ItemDraft> {
  protected readonly domain = 'catalog-ops/identifiers';
  protected readonly loader = inject(ItemLoader);
  protected readonly repository = inject(ItemRepository);
  readonly certificates = moreOf(CertificateLoader);
  readonly certificate = oneOf(CertificateLoader);
}
