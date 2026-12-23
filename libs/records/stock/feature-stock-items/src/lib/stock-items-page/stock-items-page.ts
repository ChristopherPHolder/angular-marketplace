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
  StockItemLoader,
  StockItemRepository,
} from '@marketplace/entities/stock-item/data-access';
import {
  STOCK_ITEM_STATUSES,
  StockItemDraft,
} from '@marketplace/entities/stock-item/model';
import {
  StockItemWays,
  StockItemRow,
} from '@marketplace/entities/stock-item/ui';

/** Every record of this kind: stock. */
@Component({
  selector: 'records-stock-items-page',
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
    StockItemRow,
    StockItemWays,
    TextPipe,
  ],
  templateUrl: './stock-items-page.html',
  styleUrl: './stock-items-page.scss',
})
export class StockItemsPage {
  private readonly repository = inject(StockItemRepository);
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
  protected readonly list = inject(StockItemLoader).list(this.address.request);
  protected readonly orders = [{ value: 'itemName', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: STOCK_ITEM_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Stock',
      description: 'Every record of this kind: stock.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<StockItemDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
