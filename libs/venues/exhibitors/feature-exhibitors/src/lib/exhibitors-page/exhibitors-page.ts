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
  COMPANY_INDUSTRY_OPTIONS,
  COMPANY_STATUSES,
} from '@marketplace/entities/company/model';
import { CompanyWays } from '@marketplace/entities/company/ui';
import { ExhibitorsStore } from '@marketplace/venues/exhibitors/data-access';
import { ExhibitorsPageTable } from '../exhibitors-page-table/exhibitors-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-since', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: COMPANY_STATUSES, isMain: true },
  { name: 'industry', label: 'Industry', options: COMPANY_INDUSTRY_OPTIONS },
];

/** Who has a stand, what they ordered, and what they still owe. */
@Component({
  selector: 'venues-exhibitors-page',
  imports: [
    Alert,
    BulkActions,
    CompanyWays,
    ErrorMessage,
    ExhibitorsPageTable,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './exhibitors-page.html',
})
export class ExhibitorsPage {
  private readonly store = inject(ExhibitorsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('venues.exhibitors.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'industry'],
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
      title: 'Exhibitors',
      description:
        'Who has a stand, what they ordered, and what they still owe.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}
