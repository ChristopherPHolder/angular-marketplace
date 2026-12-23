import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  BulkActions,
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import {
  ListFilter,
  NOTHING_SELECTED,
  Selection,
} from '@marketplace/core/tables/util';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  VENUE_EVENT_KIND_OPTIONS,
  VENUE_EVENT_STATUSES,
} from '@marketplace/entities/venue-event/model';
import { VenueEventWays } from '@marketplace/entities/venue-event/ui';
import { GuestListsStore } from '@marketplace/venues/guest-lists/data-access';
import { GuestListPageTable } from '../guest-list-page-table/guest-list-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'startsAt', label: 'Oldest first' },
  { value: '-startsAt', label: 'Newest first' },
  { value: '-ticketsEach', label: 'Tickets per person: highest first' },
  { value: '-resaleLimit', label: 'Resale up to: highest first' },
  { value: '-capacity', label: 'Places: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: VENUE_EVENT_STATUSES,
    isMain: true,
  },
  { name: 'kind', label: 'Kind', options: VENUE_EVENT_KIND_OPTIONS },
];

/** Who is invited, who said yes, and who is here already. */
@Component({
  selector: 'venues-guest-list-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    GuestListPageTable,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    VenueEventWays,
  ],
  templateUrl: './guest-list-page.html',
})
export class GuestListPage {
  private readonly store = inject(GuestListsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('venues.guest-lists.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'startsAt',
    filters: ['status', 'kind'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  protected readonly nothing = NOTHING_SELECTED;
  protected readonly chosen = signal<Selection>(NOTHING_SELECTED);

  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'Guest list',
      description: 'Who is invited, who said yes, and who is here already.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}
