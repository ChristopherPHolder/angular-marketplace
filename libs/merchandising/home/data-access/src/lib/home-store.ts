import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { CategoryLoader } from '@marketplace/entities/category/data-access';

/** What a merchandiser has to do today, and what the storefront shows. */
@Service()
export class HomeStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'merchandising/home';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
  protected override readonly moves = ['paused', 'live'] as const;
  readonly categories = moreOf(CategoryLoader);
  readonly category = oneOf(CategoryLoader);
}
