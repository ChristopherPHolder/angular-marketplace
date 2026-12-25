import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Catalog, CatalogDraft } from '@marketplace/entities/catalog/model';
import {
  CatalogLoader,
  CatalogRepository,
} from '@marketplace/entities/catalog/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Steering people to the right place to buy. */
@Service()
export class GuidedBuyingStore extends KindStore<Catalog, CatalogDraft> {
  protected readonly domain = 'procurement/guided-buying';
  protected readonly loader = inject(CatalogLoader);
  protected readonly repository = inject(CatalogRepository);
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
