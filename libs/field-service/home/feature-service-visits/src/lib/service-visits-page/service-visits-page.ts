import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { sharedSteps } from '@marketplace/core/processes/util';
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
  BOOKING_KIND_OPTIONS,
  BOOKING_STATUSES,
  BookingStatus,
} from '@marketplace/entities/booking/model';
import { BookingWays } from '@marketplace/entities/booking/ui';
import { HomeStore } from '@marketplace/field-service/home/data-access';
import { ServiceVisitsPageTable } from '../service-visits-page-table/service-visits-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'startsAt', label: 'Oldest first' },
  { value: '-startsAt', label: 'Newest first' },
  { value: '-people', label: 'People: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: BOOKING_STATUSES, isMain: true },
  { name: 'kind', label: 'Kind', options: BOOKING_KIND_OPTIONS },
];

/** Visits coming up and past. */
@Component({
  selector: 'field-service-service-visits-page',
  imports: [
    Alert,
    BookingWays,
    BulkActions,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    ServiceVisitsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './service-visits-page.html',
})
export class ServiceVisitsPage {
  private readonly store = inject(HomeStore);

  protected readonly address = injectListAddress({
    sort: 'startsAt',
    filters: ['status', 'kind'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  protected readonly nothing = NOTHING_SELECTED;
  protected readonly chosen = signal<Selection>(NOTHING_SELECTED);
  protected readonly chosenOnes = computed(() =>
    this.list.hasValue()
      ? this.list.value().items.filter(({ id }) => this.chosen().has(id))
      : [],
  );
  protected readonly steps = computed(() =>
    sharedSteps(this.chosenOnes(), (one) => this.store.steps(one)),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'Service visits',
      description: 'Visits coming up and past.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: BookingStatus): Promise<void> {
    const possible = this.chosenOnes().filter((one) =>
      this.store.steps(one).some(({ value }) => value === status),
    );
    const isDone = await this.work.run(() =>
      Promise.all(possible.map((one) => this.store.move(one, status))),
    );
    if (isDone) this.chosen.set(NOTHING_SELECTED);
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
  protected moveThese(
    ids: readonly string[],
    status: BookingStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
