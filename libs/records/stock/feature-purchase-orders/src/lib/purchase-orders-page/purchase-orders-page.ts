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
  PurchaseOrderLoader,
  PurchaseOrderRepository,
} from '@marketplace/entities/purchase-order/data-access';
import {
  PURCHASE_ORDER_STATUSES,
  PurchaseOrderDraft,
} from '@marketplace/entities/purchase-order/model';
import {
  PurchaseOrderWays,
  PurchaseOrderRow,
} from '@marketplace/entities/purchase-order/ui';

/** Every record of this kind: purchase orders. */
@Component({
  selector: 'records-purchase-orders-page',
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
    PurchaseOrderRow,
    PurchaseOrderWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './purchase-orders-page.html',
  styleUrl: './purchase-orders-page.scss',
})
export class PurchaseOrdersPage {
  private readonly repository = inject(PurchaseOrderRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.stock.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-createdAt',
    filters: ['status'],
  });
  protected readonly list = inject(PurchaseOrderLoader).list(
    this.address.request,
  );
  protected readonly orders = [{ value: '-createdAt', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: PURCHASE_ORDER_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Purchase orders',
      description: 'Every record of this kind: purchase orders.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<PurchaseOrderDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
