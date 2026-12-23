import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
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
  QUOTE_KIND_OPTIONS,
  QUOTE_STATUSES,
  QuoteStatus,
} from '@marketplace/entities/quote/model';
import { QuoteWays } from '@marketplace/entities/quote/ui';
import { OrderConversionStore } from '@marketplace/quoting/order-conversion/data-access';
import { AcceptedQuotesPageTable } from '../accepted-quotes-page-table/accepted-quotes-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'total', label: 'Cheapest first' },
  { value: '-total', label: 'Most expensive first' },
  { value: '-createdAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: QUOTE_STATUSES, isMain: true },
  { name: 'kind', label: 'Kind', options: QUOTE_KIND_OPTIONS },
];

/** Accepted offers not yet turned into orders. */
@Component({
  selector: 'quoting-accepted-quotes-page',
  imports: [
    AcceptedQuotesPageTable,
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
    QuoteWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './accepted-quotes-page.html',
})
export class AcceptedQuotesPage {
  private readonly store = inject(OrderConversionStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('quoting.order-conversion.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'total',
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
      title: 'Accepted quotes',
      description: 'Accepted offers not yet turned into orders.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: QuoteStatus): Promise<void> {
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
    status: QuoteStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
