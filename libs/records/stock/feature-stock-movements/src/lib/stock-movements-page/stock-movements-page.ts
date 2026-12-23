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
  StockMovementLoader,
  StockMovementRepository,
} from '@marketplace/entities/stock-movement/data-access';
import {
  STOCK_MOVEMENT_STATUSES,
  StockMovementDraft,
} from '@marketplace/entities/stock-movement/model';
import {
  StockMovementWays,
  StockMovementRow,
} from '@marketplace/entities/stock-movement/ui';

/** Every record of this kind: stock movements. */
@Component({
  selector: 'records-stock-movements-page',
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
    StockMovementRow,
    StockMovementWays,
    TextPipe,
  ],
  templateUrl: './stock-movements-page.html',
  styleUrl: './stock-movements-page.scss',
})
export class StockMovementsPage {
  private readonly repository = inject(StockMovementRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.stock.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-movedAt',
    filters: ['status'],
  });
  protected readonly list = inject(StockMovementLoader).list(
    this.address.request,
  );
  protected readonly orders = [{ value: '-movedAt', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: STOCK_MOVEMENT_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Stock movements',
      description: 'Every record of this kind: stock movements.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<StockMovementDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
