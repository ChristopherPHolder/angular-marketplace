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
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
import {
  OrderCard,
  OrderHighlight,
  OrderInspector,
  OrderLabel,
  OrderTile,
  OrderTitlePipe,
} from '@marketplace/entities/order/ui';

/** One record: order, the way it looks across the market. */
@Component({
  selector: 'records-order-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    OrderCard,
    OrderHighlight,
    OrderInspector,
    OrderLabel,
    OrderTile,
    OrderTitlePipe,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './order-record-page.html',
  styleUrl: './order-record-page.scss',
})
export class OrderRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(OrderRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.sales.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(OrderLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Order',
      description: 'One record: order.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Order>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<OrderDraft>),
    );
    this.record.reload();
  }
}
