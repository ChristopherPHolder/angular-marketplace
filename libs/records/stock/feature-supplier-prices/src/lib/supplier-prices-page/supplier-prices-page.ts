import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  SupplierPriceLoader,
  SupplierPriceRepository,
} from '@marketplace/entities/supplier-price/data-access';
import {
  SUPPLIER_PRICE_STATUSES,
  SupplierPriceDraft,
} from '@marketplace/entities/supplier-price/model';
import {
  SupplierPriceWays,
  SupplierPriceRow,
} from '@marketplace/entities/supplier-price/ui';

/** Every record of this kind: supplier prices. */
@Component({
  selector: 'records-supplier-prices-page',
  imports: [
    Alert,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    SupplierPriceRow,
    SupplierPriceWays,
    TextPipe,
  ],
  templateUrl: './supplier-prices-page.html',
  styleUrl: './supplier-prices-page.scss',
})
export class SupplierPricesPage {
  private readonly repository = inject(SupplierPriceRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.stock.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'itemName',
    filters: ['status'],
  });
  protected readonly list = inject(SupplierPriceLoader).list(
    this.address.request,
  );
  protected readonly orders = [{ value: 'itemName', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: SUPPLIER_PRICE_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Supplier prices',
      description: 'Every record of this kind: supplier prices.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<SupplierPriceDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
