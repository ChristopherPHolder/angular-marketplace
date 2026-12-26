import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Catalog, CatalogDraft } from '@marketplace/entities/catalog/model';
import {
  CatalogLoader,
  CatalogRepository,
} from '@marketplace/entities/catalog/data-access';
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** Catalogs that suppliers or buyers upload and keep here. */
@Service()
export class HostedCatalogsStore extends KindStore<Catalog, CatalogDraft> {
  protected readonly domain = 'procurement/hosted-catalogs';
  protected readonly loader = inject(CatalogLoader);
  protected readonly repository = inject(CatalogRepository);
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
