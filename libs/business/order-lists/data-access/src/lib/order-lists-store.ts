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

/** Things a company buys again and again. */
@Service()
export class OrderListsStore extends KindStore<Collection, CollectionDraft> {
  protected readonly domain = 'business/order-lists';
  protected readonly loader = inject(CollectionLoader);
  protected readonly repository = inject(CollectionRepository);
  protected override readonly moves = ['published', 'archived'] as const;
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
