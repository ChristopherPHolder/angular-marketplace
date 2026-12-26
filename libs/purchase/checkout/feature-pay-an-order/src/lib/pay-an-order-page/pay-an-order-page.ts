import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ApiError } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { marketUrl } from '@marketplace/core/navigation/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OrderInside, OrderSums } from '@marketplace/entities/order/ui';
import { CheckoutStore } from '@marketplace/purchase/checkout/data-access';
import { methodNamed, waysToPayNow } from '@marketplace/purchase/checkout/util';

const CONFLICT = 409;

/** For an order that waits for its money: how to pay it, and nothing else. */
@Component({
  selector: 'purchase-pay-an-order-page',
  imports: [
    Alert,
    Button,
    EmptyState,
    LoadFailure,
    LoadingState,
    MarketLink,
    OrderInside,
    OrderSums,
    PageHeading,
    PageLayout,
    SchemaForm,
    Slot,
    TextPipe,
  ],
  templateUrl: './pay-an-order-page.html',
  styleUrl: './pay-an-order-page.scss',
})
export class PayAnOrderPage {
  private readonly store = inject(CheckoutStore);
  private readonly router = inject(Router);
  private readonly configuration = inject(MarketStore).configuration;

  protected readonly id = injectRouteId();
  protected readonly order = this.store.one(this.id);
  private readonly ways = computed(() =>
    waysToPayNow(this.configuration().selling?.checkout),
  );
  /** Not in a market that only takes transfers. */
  protected readonly schema = computed((): FormSchema | undefined => {
    const options = this.ways();
    if (!options.length) return undefined;
    return {
      fields: [
        {
          name: 'wantPay',
          label: 'How do you want to pay?',
          type: 'choice',
          required: true,
          options,
        },
      ],
    };
  });
  protected readonly paying = new Attempt((error) =>
    error instanceof ApiError && error.status === CONFLICT
      ? error.message
      : 'That didn’t work. Try it again in a moment.',
  );

  constructor() {
    describePage(() => ({ title: 'Pay an order', isPrivate: true }));
  }

  protected async pay({ wantPay }: FormValues): Promise<void> {
    const orderId = this.id();
    const isPaid = await this.paying.run(() =>
      this.store.payOrder({ orderId, method: methodNamed(wantPay) }),
    );
    if (!isPaid) return;
    const { market } = this.configuration();
    // Nobody goes back to pay a second time.
    await this.router.navigateByUrl(
      marketUrl(market, `orders/history/order/${orderId}`),
      { replaceUrl: true },
    );
  }
}
