import { Component, computed, inject, input } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ORDER_DELIVERY_MODE_OPTIONS } from '@marketplace/entities/order/model';
import {
  OrderInside,
  OrderProgress,
  OrderSums,
} from '@marketplace/entities/order/ui';
import { CheckoutStore } from '@marketplace/purchase/checkout/data-access';

/**
 * What somebody bought without an account. Its address is the key to it: it
 * has a long one that nobody can guess, `?key=…`, and it is in their e-mail.
 */
@Component({
  selector: 'purchase-guest-order-page',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    Link,
    LoadFailure,
    LoadingState,
    MarketLink,
    OrderInside,
    OrderProgress,
    OrderSums,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './guest-order-page.html',
  styleUrl: './guest-order-page.scss',
})
export class GuestOrderPage {
  readonly key = input<string>();

  protected readonly orders = inject(CheckoutStore).guestOrders(
    () => this.key() || undefined,
  );
  protected readonly heading = computed(() =>
    this.orders.hasValue() && this.orders.value().length > 1
      ? 'Your orders'
      : 'Your order',
  );
  protected readonly modes = ORDER_DELIVERY_MODE_OPTIONS;

  constructor() {
    describePage(() => ({ title: this.heading(), isPrivate: true }));
  }
}
