import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  Collection,
  CollectionDraft,
} from '@marketplace/entities/collection/model';
import {
  CollectionLoader,
  CollectionRepository,
} from '@marketplace/entities/collection/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Listings somebody put together with care. */
@Service()
export class CollectionsStore extends KindStore<Collection, CollectionDraft> {
  protected readonly domain = 'discovery/collections';
  protected readonly loader = inject(CollectionLoader);
  protected readonly repository = inject(CollectionRepository);
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
