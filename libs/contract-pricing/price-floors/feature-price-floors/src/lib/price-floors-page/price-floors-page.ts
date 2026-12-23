import { Component, computed, inject, signal } from '@angular/core';
import { PriceFloorsStore } from '@marketplace/contract-pricing/price-floors/data-access';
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
  BUSINESS_RULE_AREA_OPTIONS,
  BUSINESS_RULE_STATUSES,
} from '@marketplace/entities/business-rule/model';
import { BusinessRuleWays } from '@marketplace/entities/business-rule/ui';
import { PriceFloorsPageTable } from '../price-floors-page-table/price-floors-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'priority', label: 'Order: lowest first' },
  { value: '-priority', label: 'Order: highest first' },
  { value: '-matches', label: 'Applied: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: BUSINESS_RULE_STATUSES,
    isMain: true,
  },
  { name: 'area', label: 'Area', options: BUSINESS_RULE_AREA_OPTIONS },
];

/** Floors by product and category. */
@Component({
  selector: 'contract-pricing-price-floors-page',
  imports: [
    Alert,
    BulkActions,
    BusinessRuleWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    PriceFloorsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './price-floors-page.html',
})
export class PriceFloorsPage {
  private readonly store = inject(PriceFloorsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('contract-pricing.price-floors.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'priority',
    filters: ['status', 'area'],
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
      title: 'Price floors',
      description: 'Floors by product and category.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}
