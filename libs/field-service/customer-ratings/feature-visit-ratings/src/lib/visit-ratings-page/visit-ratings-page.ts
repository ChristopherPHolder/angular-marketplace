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
  REVIEW_STATUSES,
  ReviewStatus,
} from '@marketplace/entities/review/model';
import { ReviewWays } from '@marketplace/entities/review/ui';
import { CustomerRatingsStore } from '@marketplace/field-service/customer-ratings/data-access';
import { VisitRatingsPageTable } from '../visit-ratings-page-table/visit-ratings-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-writtenAt', label: 'Newest first' },
  { value: 'writtenAt', label: 'Oldest first' },
  { value: '-rating', label: 'Rating: highest first' },
  { value: '-helpful', label: 'Found helpful: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: REVIEW_STATUSES, isMain: true },
];

/** Ratings of visits. */
@Component({
  selector: 'field-service-visit-ratings-page',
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
    ReviewWays,
    Slot,
    TextPipe,
    VisitRatingsPageTable,
  ],
  templateUrl: './visit-ratings-page.html',
})
export class VisitRatingsPage {
  private readonly store = inject(CustomerRatingsStore);

  protected readonly address = injectListAddress({
    sort: '-writtenAt',
    filters: ['status'],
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
      title: 'Visit ratings',
      description: 'Ratings of visits.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: ReviewStatus): Promise<void> {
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
    status: ReviewStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
