import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  Notification,
  NotificationDraft,
} from '@marketplace/entities/notification/model';
import {
  NotificationLoader,
  NotificationRepository,
} from '@marketplace/entities/notification/data-access';
import { QueryStore } from '@marketplace/search/query/data-access';
import { FiltersStore } from '@marketplace/search/filters/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Searches that go on by themselves. */
@Service()
export class SavedSearchesStore extends KindStore<
  Notification,
  NotificationDraft
> {
  protected readonly domain = 'search/saved-searches';
  protected readonly loader = inject(NotificationLoader);
  protected readonly repository = inject(NotificationRepository);
  protected override readonly moves = ['read', 'archived'] as const;
  protected override readonly hears = ['listing.published'];
  protected override readonly leavesTracesIn = [
    inject(QueryStore),
    inject(FiltersStore),
  ];
  protected override readonly tells = [
    {
      on: 'create',
      topic: 'search.new-match',
      text: 'New match for your search: {what}',
      value: 'title',
    },
  ] as const;
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
