import { Component, computed, inject, input, signal } from '@angular/core';
import { ApiError } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { checkoutFor } from '@marketplace/core/selling/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Order } from '@marketplace/entities/order/model';
import { BagStore } from '@marketplace/purchase/bag/data-access';
import { CheckoutStore } from '@marketplace/purchase/checkout/data-access';
import { readAnswers } from '@marketplace/purchase/checkout/util';
import { lineOfItem, lineOfOffer } from '../checkout-lines/checkout-line';
import { CheckoutLines } from '../checkout-lines/checkout-lines';
import { CheckoutPlaced } from '../checkout-placed/checkout-placed';

/** The server had a reason, and people can do something about it. */
const REASONS = [409, 422];

/** A few short steps, and what is in the bag is theirs. */
@Component({
  selector: 'purchase-checkout-page',
  imports: [
    Alert,
    Button,
    CheckoutLines,
    CheckoutPlaced,
    EmptyState,
    FormFlowView,
    Link,
    LoadFailure,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './checkout-page.html',
})
export class CheckoutPage {
  private readonly checkout = inject(CheckoutStore);
  private readonly configuration = inject(MarketStore).configuration;
  protected readonly store = inject(BagStore);

  /** What two people agreed on, instead of the bag: `?offerId=demo:7`. */
  readonly offerId = input<string>();

  protected readonly flow = injectFormFlow(
    'purchase/checkout/checkout',
    checkoutFor(this.configuration().selling?.checkout, { isGuest: false }),
    {
      problem: (error) =>
        error instanceof ApiError && REASONS.includes(error.status)
          ? error.message
          : 'That didn’t work. Your answers are still here, so try it again.',
    },
  );

  protected readonly isSent = this.flow.steps.some(({ schema }) =>
    schema.fields.some(({ name }) => name === 'shouldCome'),
  );
  protected readonly bag = this.store.contents();
  protected readonly offer = this.checkout.offer(
    () => this.offerId() || undefined,
  );
  private readonly listing = this.checkout.listing(() =>
    this.offer.hasValue() ? this.offer.value()?.listingId : undefined,
  );
  protected readonly lines = computed(() => {
    if (!this.offerId()) {
      return this.bag
        .items()
        .map((item) => lineOfItem(item, this.configuration()));
    }
    const offer = this.offer.hasValue() ? this.offer.value() : undefined;
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    return offer ? [lineOfOffer(offer, listing)] : [];
  });
  protected readonly hasProblem = computed(() =>
    this.lines().some(({ problem }) => problem),
  );
  protected readonly isEmpty = computed(
    () =>
      !this.offerId() &&
      this.store.isReady() &&
      this.bag.listings.hasValue() &&
      !this.lines().length,
  );
  /** Once it is paid: one for each seller. */
  protected readonly orders = signal<readonly Order[]>([]);

  constructor() {
    describePage(() => ({
      title: 'Checkout',
      description: 'A few short steps, and it is yours.',
    }));
  }

  protected async pay(): Promise<void> {
    const offerId = this.offerId();
    const isPaid = await this.flow.send(async () => {
      const orders = await this.checkout.pay({
        ...readAnswers(this.flow.answers()),
        ...(offerId ? { offerId } : { lines: this.store.lines() }),
      });
      this.orders.set(orders);
    });
    if (!isPaid) this.reload();
    else if (!offerId) this.store.empty();
  }

  /** Somebody else may have been quicker. */
  protected reload(): void {
    this.bag.listings.reload();
    this.offer.reload();
  }
}
