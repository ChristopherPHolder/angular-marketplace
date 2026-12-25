import { ResourceRef, Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';

/** What might suit somebody, from what they looked at. */
@Service()
export class RecommendationsStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'discovery/recommendations';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
  protected override readonly hears = ['bag.item-added'];

  /** These ones, in this order. */
  many(
    ids: () => readonly string[],
  ): ResourceRef<readonly Listing[] | undefined> {
    return this.loader.many(ids);
  }
}
