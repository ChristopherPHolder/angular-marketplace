import { Component, computed, inject, signal } from '@angular/core';
import { BrandRegistryStore } from '@marketplace/catalog-ops/brand-registry/data-access';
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
import { RegisteredBrandsPageTable } from '../registered-brands-page-table/registered-brands-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-since', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: COMPANY_STATUSES, isMain: true },
  { name: 'industry', label: 'Industry', options: COMPANY_INDUSTRY_OPTIONS },
];

/** Brands registered and who owns them. */
@Component({
  selector: 'catalog-ops-registered-brands-page',
  imports: [
    Alert,
    BulkActions,
    CompanyWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    RegisteredBrandsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './registered-brands-page.html',
})
export class RegisteredBrandsPage {
  private readonly store = inject(BrandRegistryStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('catalog-ops.brand-registry.manage'),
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
      title: 'Registered brands',
      description: 'Brands registered and who owns them.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}
