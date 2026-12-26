import { Component, computed, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ApiError } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { asksFor, checkoutFor } from '@marketplace/core/selling/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { isSentTo } from '@marketplace/entities/listing/model';
import { Order } from '@marketplace/entities/order/model';
import { sumMoney } from '@marketplace/toolkit/money';
import { BagStore } from '@marketplace/purchase/bag/data-access';
import { deliveriesOf } from '@marketplace/purchase/bag/util';
import { CheckoutStore } from '@marketplace/purchase/checkout/data-access';
import {
  NOT_SENT_THERE,
  deliveryWish,
  readAnswers,
  readGuest,
} from '@marketplace/purchase/checkout/util';
import {
  CheckoutLine,
  lineOfBid,
  lineOfItem,
  lineOfOffer,
} from '../checkout-lines/checkout-line';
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
    MoneyPipe,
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
  /** Or what somebody won in an auction: `?bidId=demo:7`. */
  readonly bidId = input<string>();

  /** Whoever signs in on the way comes back to a new page. */
  protected readonly isGuest = !inject(Session).isSignedIn();
  protected readonly address = inject(Router).url;

  protected readonly flow = injectFormFlow(
    this.isGuest
      ? 'purchase/checkout/guest-checkout'
      : 'purchase/checkout/checkout',
    checkoutFor(this.configuration().selling?.checkout, {
      isGuest: this.isGuest,
    }),
    {
      problem: (error) =>
        error instanceof ApiError && REASONS.includes(error.status)
          ? error.message
          : 'That didn’t work. Your answers are still here, so try it again.',
    },
  );

  private readonly isSent = asksFor(this.flow.steps, 'streetNumber');
  /** Changes with every answer, so nobody is surprised once they paid. */
  private readonly delivery = computed(() =>
    deliveryWish(this.flow.answers(), this.isSent),
  );
  protected readonly bag = this.store.contents(this.delivery);
  protected readonly offer = this.checkout.offer(
    () => this.offerId() || undefined,
  );
  protected readonly bid = this.checkout.bid(() => this.bidId() || undefined);
  /** Whichever of the two it is about, once it is here. */
  private readonly agreed = computed(
    () =>
      (this.offer.hasValue() ? this.offer.value() : undefined) ??
      (this.bid.hasValue() ? this.bid.value() : undefined),
  );
  protected readonly isAgreed = computed(() =>
    Boolean(this.offerId() || this.bidId()),
  );
  /** Somebody comes back to a message from last week. */
  protected readonly isPaidAlready = computed(
    () => this.agreed()?.status === 'paid',
  );
  private readonly listing = this.checkout.listing(
    () => this.agreed()?.listingId,
  );
  private readonly found = computed((): readonly CheckoutLine[] => {
    if (!this.isAgreed()) {
      return this.bag
        .items()
        .map((item) => lineOfItem(item, this.configuration()));
    }
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    if (this.offer.hasValue())
      return [lineOfOffer(this.offer.value(), listing)];
    return this.bid.hasValue() ? [lineOfBid(this.bid.value(), listing)] : [];
  });
  protected readonly hasProblem = computed(() =>
    this.found().some(({ problem }) => problem),
  );
  protected readonly lines = computed(() =>
    this.found().map((line): CheckoutLine => {
      const isThere = !line.listing || isSentTo(line.listing, this.delivery());
      return isThere
        ? line
        : { ...line, problem: line.problem ?? { text: NOT_SENT_THERE } };
    }),
  );
  protected readonly staysAway = computed(() =>
    this.lines().some(({ problem }) => problem?.text === NOT_SENT_THERE),
  );
  protected readonly deliveries = computed(() =>
    this.isSent
      ? deliveriesOf(
          this.found().flatMap(({ listing, price, quantity }) =>
            listing ? [{ listing: { ...listing, price }, quantity }] : [],
          ),
          this.delivery(),
        )
      : undefined,
  );
  protected readonly total = computed(() => {
    const sums = [
      ...this.lines().map(({ sum }) => sum),
      ...(this.deliveries() ?? []).map(({ price }) => price),
    ];
    return sums.length ? sumMoney(sums, sums[0].currency) : undefined;
  });
  protected readonly isEmpty = computed(
    () =>
      !this.isAgreed() &&
      this.store.isReady() &&
      this.bag.listings.hasValue() &&
      !this.lines().length,
  );
  /** Once it is paid: one for each seller. */
  protected readonly orders = signal<readonly Order[]>([]);
  /** The way back to them for somebody without an account. */
  protected readonly guestKey = signal<string | undefined>(undefined);

  constructor() {
    describePage(() => ({
      title: 'Checkout',
      description: 'A few short steps, and it is yours.',
    }));
  }

  protected async pay(): Promise<void> {
    const [offerId, bidId] = [this.offerId(), this.bidId()];
    const isPaid = await this.flow.send(async () => {
      const answers = this.flow.answers();
      if (this.isGuest) {
        const { orders, key } = await this.checkout.payAsGuest({
          ...readAnswers(answers),
          guest: readGuest(answers),
          lines: this.store.lines(),
        });
        this.guestKey.set(key);
        this.orders.set(orders);
        return;
      }
      const orders = await this.checkout.pay({
        ...readAnswers(answers),
        ...(offerId
          ? { offerId }
          : bidId
            ? { bidId }
            : { lines: this.store.lines() }),
      });
      this.orders.set(orders);
    });
    if (!isPaid) this.reload();
    else if (!this.isAgreed()) this.store.empty();
  }

  /** Somebody else may have been quicker. */
  protected reload(): void {
    this.bag.listings.reload();
    this.offer.reload();
    this.bid.reload();
  }
}
