import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** Listings in the buyer’s language. */
@Service()
export class TranslationsStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'cross-border/translations';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
  protected override readonly moves = ['paused', 'live'] as const;
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}
