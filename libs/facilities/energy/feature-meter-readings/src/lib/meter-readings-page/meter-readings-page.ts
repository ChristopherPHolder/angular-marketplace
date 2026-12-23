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
import { EnergyStore } from '@marketplace/facilities/energy/data-access';
import { MeterReadingsPageTable } from '../meter-readings-page-table/meter-readings-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'label', label: 'From A to Z' },
  { value: '-value', label: 'Now: highest first' },
  { value: '-measuredAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'group', label: 'Topic', options: METRIC_GROUP_OPTIONS },
  { name: 'unit', label: 'Counted in', options: METRIC_UNIT_OPTIONS },
];

/** Meters and their latest figures. */
@Component({
  selector: 'facilities-meter-readings-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MeterReadingsPageTable,
    MetricWays,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './meter-readings-page.html',
})
export class MeterReadingsPage {
  private readonly store = inject(EnergyStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('facilities.energy.manage'),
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
      title: 'Meter readings',
      description: 'Meters and their latest figures.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}
