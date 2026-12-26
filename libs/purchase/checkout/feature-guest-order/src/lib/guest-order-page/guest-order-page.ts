import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { ApiError } from '@marketplace/core/api/util';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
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

const NOT_SIGNED_IN = 401;
const CONFLICT = 409;

/**
 * What somebody bought without an account. Its address is the key to it: it
 * has a long one that nobody can guess, `?key=…`, and it is in their e-mail.
 * Whoever has an account by now can take the order into it.
 */
@Component({
  selector: 'purchase-guest-order-page',
  imports: [
    Alert,
    Button,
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

  private readonly store = inject(CheckoutStore);
  protected readonly answer = this.store.guestOrders(
    () => this.key() || undefined,
  );
  protected readonly heading = computed(() =>
    this.answer.hasValue() && this.answer.value().orders.length > 1
      ? 'Your orders'
      : 'Your order',
  );
  protected readonly isSignedIn = inject(Session).isSignedIn;
  /** Somebody took it into their account, and isn't signed in right now. */
  protected readonly isInAccount = computed(() => {
    const error = this.answer.error();
    return error instanceof ApiError && error.status === NOT_SIGNED_IN;
  });
  /** Whoever signs in from here comes back to it. */
  protected readonly address = inject(Router).url;
  protected readonly claiming = new Attempt((error) =>
    error instanceof ApiError && error.status === CONFLICT
      ? error.message
      : 'That didn’t work. Try it again in a moment.',
  );
  protected readonly modes = ORDER_DELIVERY_MODE_OPTIONS;

  constructor() {
    describePage(() => ({ title: this.heading(), isPrivate: true }));
  }

  protected claim(): Promise<boolean> {
    return this.claiming.run(async () =>
      this.answer.set(await this.store.claimGuestOrders(this.key() ?? '')),
    );
  }
}
