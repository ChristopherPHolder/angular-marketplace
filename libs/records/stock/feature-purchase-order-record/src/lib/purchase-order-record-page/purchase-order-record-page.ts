import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  PurchaseOrderLoader,
  PurchaseOrderRepository,
} from '@marketplace/entities/purchase-order/data-access';
import {
  PurchaseOrder,
  PurchaseOrderDraft,
} from '@marketplace/entities/purchase-order/model';
import {
  PurchaseOrderCard,
  PurchaseOrderHighlight,
  PurchaseOrderInspector,
  PurchaseOrderLabel,
  PurchaseOrderTile,
  PurchaseOrderTitlePipe,
} from '@marketplace/entities/purchase-order/ui';

/** One record: purchase order, the way it looks across the market. */
@Component({
  selector: 'records-purchase-order-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    PurchaseOrderCard,
    PurchaseOrderHighlight,
    PurchaseOrderInspector,
    PurchaseOrderLabel,
    PurchaseOrderTile,
    PurchaseOrderTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './purchase-order-record-page.html',
  styleUrl: './purchase-order-record-page.scss',
})
export class PurchaseOrderRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(PurchaseOrderRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.stock.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(PurchaseOrderLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Purchase order',
      description: 'One record: purchase order.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<PurchaseOrder>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<PurchaseOrderDraft>),
    );
    this.record.reload();
  }
}
