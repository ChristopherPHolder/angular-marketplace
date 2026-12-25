import { Component, computed, inject, signal } from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { KindLabel } from '@marketplace/core/kinds/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { NextSteps } from '@marketplace/core/processes/ui';
import { NextStep } from '@marketplace/core/processes/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingHorizontalCard } from '@marketplace/entities/listing/ui';
import {
  belowAskingPrice,
  isOfferTooLate,
  Offer,
  OFFER_KIND,
} from '@marketplace/entities/offer/model';
import { OffersReceivedStore } from '@marketplace/selling/offers-received/data-access';
import { Due } from '@marketplace/selling/parts/ui';
import { CounterForm } from '../counter-form/counter-form';
import { PriceLine } from '../price-line/price-line';

/** It asks once more, because nobody can take it back. */
const DECLINE: readonly NextStep[] = [
  { value: 'declined', label: 'Decline', isFinal: true },
];

/** One offer, next to everything that helps to decide: accept, ask for more, or decline. */
@Component({
  selector: 'selling-answer-an-offer-page',
  imports: [
    Alert,
    Button,
    CounterForm,
    Due,
    Icon,
    KindLabel,
    Link,
    ListingHorizontalCard,
    LoadFailure,
    LoadingState,
    MarketLink,
    MoneyPipe,
    NextSteps,
    PageLayout,
    PriceLine,
    Slot,
    TextPipe,
  ],
  templateUrl: './answer-an-offer-page.html',
  styleUrl: './answer-an-offer-page.scss',
})
export class AnswerAnOfferPage {
  protected readonly offerKind = OFFER_KIND;
  private readonly store = inject(OffersReceivedStore);
  private readonly actions = inject(Actions);

  protected readonly id = injectRouteId();
  protected readonly offer = this.store.one(this.id);
  private readonly found = computed(() =>
    this.offer.hasValue() ? this.offer.value() : undefined,
  );
  protected readonly listing = this.store.listing(
    () => this.found()?.listingId,
  );
  private readonly rivals = this.store.list(() => {
    const listingId = this.found()?.listingId;
    return listingId
      ? { filters: { listingId, status: 'open,countered' }, pageSize: 50 }
      : undefined;
  });
  protected readonly others = computed(() =>
    this.rivals.hasValue()
      ? this.rivals.value().items.filter(({ id }) => id !== this.id())
      : [],
  );
  protected readonly isBeaten = computed(() => {
    const amount = this.found()?.amount.amount ?? 0;
    return this.others().some((other) => other.amount.amount > amount);
  });
  protected readonly below = computed(() => {
    const offer = this.found();
    return offer ? belowAskingPrice(offer) : 0;
  });
  protected readonly canAnswer = computed(() => {
    const offer = this.found();
    return offer?.status === 'open' && !isOfferTooLate(offer);
  });
  protected readonly canAsk = computed(() =>
    this.actions.isAvailable('message.start'),
  );

  protected readonly thought = signal<number | undefined>(undefined);
  protected readonly isCountering = signal(false);
  protected readonly no = DECLINE;
  protected readonly work = new Attempt();

  constructor() {
    describePage(() => ({ title: 'Answer an offer', isPrivate: true }));
  }

  protected accept(offer: Offer): Promise<boolean> {
    return this.answer(() => this.store.move(offer, 'accepted'));
  }

  protected decline(offer: Offer): Promise<boolean> {
    return this.answer(() => this.store.move(offer, 'declined'));
  }

  protected counter(offer: Offer, amount: number): Promise<boolean> {
    return this.answer(() =>
      this.store.change(offer.id, {
        status: 'countered',
        counterAmount: { ...offer.askingPrice, amount },
      }),
    );
  }

  protected ask({ listingId, buyerId }: Offer): void {
    void this.actions.run({
      name: 'message.start',
      params: { listingId, userId: buyerId },
    });
  }

  private answer(send: () => Promise<Offer>): Promise<boolean> {
    return this.work.run(async () => {
      this.offer.set(await send());
      this.isCountering.set(false);
      this.thought.set(undefined);
    });
  }
}
