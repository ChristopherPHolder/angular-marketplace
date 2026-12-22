import { Component, computed, inject, input, signal } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Order, canCancelOrder } from '@marketplace/entities/order/model';
import { OrderChoice } from '@marketplace/entities/order/ui';
import { CancellationsStore } from '@marketplace/orders/cancellations/data-access';
import { CancelForm } from '../cancel-form/cancel-form';
import { Cancelled } from '../cancelled/cancelled';

/** Stops an order as long as nobody has sent it. */
@Component({
  selector: 'orders-cancel-an-order-page',
  imports: [
    Button,
    CancelForm,
    Cancelled,
    EmptyState,
    LoadFailure,
    LoadingState,
    MarketLink,
    OrderChoice,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './cancel-an-order-page.html',
})
export class CancelAnOrderPage {
  private readonly store = inject(CancellationsStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly order = this.store.one(this.orderId);
  protected readonly canStop = computed(
    () => this.order.hasValue() && canCancelOrder(this.order.value()),
  );
  /** The order that was stopped just now, as it was before. */
  protected readonly stopped = signal<Order | undefined>(undefined);

  protected readonly orders = this.store.list(() =>
    this.orderId()
      ? undefined
      : { filters: { status: 'placed,paid,preparing,ready' }, pageSize: 50 },
  );

  constructor() {
    describePage(() => ({ title: 'Cancel an order', isPrivate: true }));
  }
}
