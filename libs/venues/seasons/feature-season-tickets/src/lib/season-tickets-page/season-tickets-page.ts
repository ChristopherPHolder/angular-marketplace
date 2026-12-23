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
import { SEASON_STATUSES } from '@marketplace/entities/season/model';
import { SeasonWays } from '@marketplace/entities/season/ui';
import { SeasonsStore } from '@marketplace/venues/seasons/data-access';
import { SeasonTicketsPageTable } from '../season-tickets-page-table/season-tickets-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-startsAt', label: 'Newest first' },
  { value: 'startsAt', label: 'Oldest first' },
  { value: '-discount', label: 'Less than single tickets: highest first' },
  { value: '-sold', label: 'Sold: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: SEASON_STATUSES, isMain: true },
];

/** What is on sale for the whole season, and who renewed. */
@Component({
  selector: 'venues-season-tickets-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    SeasonTicketsPageTable,
    SeasonWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './season-tickets-page.html',
})
export class SeasonTicketsPage {
  private readonly store = inject(SeasonsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('venues.seasons.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-startsAt',
    filters: ['status'],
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
      title: 'Season tickets',
      description: 'What is on sale for the whole season, and who renewed.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}
