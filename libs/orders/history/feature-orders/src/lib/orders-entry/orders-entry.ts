import { Component, computed, inject, input } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { KindLabel } from '@marketplace/core/kinds/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Link } from '@marketplace/design-system/link';
import { Order, ORDER_KIND } from '@marketplace/entities/order/model';
import { HistoryStore } from '@marketplace/orders/history/data-access';
import { Advice, OrderPictures } from '@marketplace/orders/history/ui';

/** One order in the list: what is in it, how it stands, and what to do about it. */
@Component({
  selector: 'orders-orders-entry',
  imports: [
    Advice,
    Alert,
    KindLabel,
    Link,
    MarketLink,
    MoneyPipe,
    OrderPictures,
    TextPipe,
  ],
  templateUrl: './orders-entry.html',
  styleUrl: './orders-entry.scss',
})
export class OrdersEntry {
  protected readonly orderKind = ORDER_KIND;
  private readonly store = inject(HistoryStore);

  readonly order = input.required<Order>();

  protected readonly confirming = new Attempt();
  protected readonly names = computed(() =>
    this.order()
      .lines.map(({ listingName }) => listingName)
      .join(', '),
  );

  protected confirm(): Promise<boolean> {
    return this.confirming.run(() => this.store.confirm(this.order()));
  }
}
