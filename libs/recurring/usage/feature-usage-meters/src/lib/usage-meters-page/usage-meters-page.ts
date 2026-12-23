import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  METRIC_GROUP_OPTIONS,
  METRIC_UNIT_OPTIONS,
} from '@marketplace/entities/metric/model';
import { MetricWays } from '@marketplace/entities/metric/ui';
import { UsageStore } from '@marketplace/recurring/usage/data-access';
import { UsageMetersPageTable } from '../usage-meters-page-table/usage-meters-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'label', label: 'From A to Z' },
  { value: '-value', label: 'Now: highest first' },
  { value: '-measuredAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'group', label: 'Topic', options: METRIC_GROUP_OPTIONS },
  { name: 'unit', label: 'Counted in', options: METRIC_UNIT_OPTIONS },
];

/** Meters and what they recorded. */
@Component({
  selector: 'recurring-usage-meters-page',
  imports: [
    ErrorMessage,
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
    UsageMetersPageTable,
  ],
  templateUrl: './usage-meters-page.html',
})
export class UsageMetersPage {
  private readonly store = inject(UsageStore);

  protected readonly address = injectListAddress({
    sort: 'label',
    filters: ['group', 'unit'],
  });
  protected readonly metrics = this.store.metrics(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Usage meters',
      description: 'Meters and what they recorded.',
      isPrivate: true,
    }));
  }
}
