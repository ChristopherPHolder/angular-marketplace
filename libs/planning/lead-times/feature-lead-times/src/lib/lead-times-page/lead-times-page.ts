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
  METRIC_GROUP_OPTIONS,
  METRIC_UNIT_OPTIONS,
} from '@marketplace/entities/metric/model';
import { MetricWays } from '@marketplace/entities/metric/ui';
import { LeadTimesStore } from '@marketplace/planning/lead-times/data-access';
import { LeadTimesPageTable } from '../lead-times-page-table/lead-times-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'label', label: 'From A to Z' },
  { value: '-value', label: 'Now: highest first' },
  { value: '-measuredAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'group', label: 'Topic', options: METRIC_GROUP_OPTIONS },
  { name: 'unit', label: 'Counted in', options: METRIC_UNIT_OPTIONS },
];

/** Measured lead times by supplier. */
@Component({
  selector: 'planning-lead-times-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    LeadTimesPageTable,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MetricWays,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './lead-times-page.html',
})
export class LeadTimesPage {
  private readonly store = inject(LeadTimesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('planning.lead-times.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'label',
    filters: ['group', 'unit'],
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
      title: 'Lead times',
      description: 'Measured lead times by supplier.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}
