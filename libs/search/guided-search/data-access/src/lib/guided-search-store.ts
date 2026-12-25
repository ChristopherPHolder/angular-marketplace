import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { FiltersStore } from '@marketplace/search/filters/data-access';
import { CategoryLoader } from '@marketplace/entities/category/data-access';

/** A few questions instead of a search field. */
@Service()
export class GuidedSearchStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'search/guided-search';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
  protected override readonly leavesTracesIn = [inject(FiltersStore)];
  readonly categories = moreOf(CategoryLoader);
  readonly category = oneOf(CategoryLoader);
}
