import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Order, ORDER_KIND } from '@marketplace/entities/order/model';
import { HistoryStore } from '@marketplace/orders/history/data-access';
import { OrderProgress, OrderSums } from '@marketplace/entities/order/ui';
import { Advice } from '@marketplace/orders/history/ui';
import { OrderPageAddress } from '../order-page-address/order-page-address';
import { OrderPageHeading } from '../order-page-heading/order-page-heading';
import { OrderPageHelp } from '../order-page-help/order-page-help';
import { OrderPageLine } from '../order-page-line/order-page-line';
import { OrderPageSkeleton } from '../order-page-skeleton/order-page-skeleton';

/**
 * What somebody bought, how far it is, and what they can do about it. Markets
 * add widgets about the same order: its parcel, its return, its warranty.
 */
@Component({
  selector: 'orders-order-page',
  imports: [
    Advice,
    Alert,
    OrderProgress,
    LoadFailure,
    OrderPageAddress,
    OrderPageHeading,
    OrderPageHelp,
    OrderPageLine,
    OrderPageSkeleton,
    OrderSums,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './order-page.html',
  styleUrl: './order-page.scss',
})
export class OrderPage {
  private readonly store = inject(HistoryStore);

  protected readonly id = injectRouteId();
  protected readonly order = this.store.one(this.id);
  protected readonly confirming = new Attempt();

  constructor() {
    describePage(() => ({
      title: this.order.hasValue()
        ? ORDER_KIND.titleOf(this.order.value())
        : 'Order',
      isPrivate: true,
    }));
  }

  protected confirm(order: Order): Promise<boolean> {
    return this.confirming.run(async () =>
      this.order.set(await this.store.confirm(order)),
    );
  }
}
