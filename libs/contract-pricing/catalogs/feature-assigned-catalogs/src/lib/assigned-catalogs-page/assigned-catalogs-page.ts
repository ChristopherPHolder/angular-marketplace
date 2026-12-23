import { Component, computed, inject, signal } from '@angular/core';
import { CatalogsStore } from '@marketplace/contract-pricing/catalogs/data-access';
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
  CATALOG_LANGUAGE_OPTIONS,
  CATALOG_STATUSES,
} from '@marketplace/entities/catalog/model';
import { CatalogWays } from '@marketplace/entities/catalog/ui';
import { AssignedCatalogsPageTable } from '../assigned-catalogs-page-table/assigned-catalogs-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-updatedAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: CATALOG_STATUSES, isMain: true },
  { name: 'language', label: 'Language', options: CATALOG_LANGUAGE_OPTIONS },
];

/** Catalogs and the accounts that get them. */
@Component({
  selector: 'contract-pricing-assigned-catalogs-page',
  imports: [
    Alert,
    AssignedCatalogsPageTable,
    BulkActions,
    CatalogWays,
    ErrorMessage,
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
  templateUrl: './assigned-catalogs-page.html',
})
export class AssignedCatalogsPage {
  private readonly store = inject(CatalogsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('contract-pricing.catalogs.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'language'],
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
      title: 'Assigned catalogs',
      description: 'Catalogs and the accounts that get them.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}
