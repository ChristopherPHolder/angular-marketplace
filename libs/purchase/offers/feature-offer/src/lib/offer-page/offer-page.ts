import { Component, computed, inject } from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { KindLabel } from '@marketplace/core/kinds/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { MovingList } from '@marketplace/core/motion/ui';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingHorizontalCard } from '@marketplace/entities/listing/ui';
import {
  OFFER_KIND,
  Offer,
  OfferStatus,
  isOfferTooLate,
} from '@marketplace/entities/offer/model';
import { OffersStore } from '@marketplace/purchase/offers/data-access';
import { OfferAnswer } from '@marketplace/purchase/offers/ui';
import { offerNews, offerTalk } from '@marketplace/purchase/offers/util';

/** One offer somebody made: what was said about the price, and what they can do now. */
@Component({
  selector: 'purchase-offer-page',
  imports: [
    Alert,
    Button,
    DatePipe,
    Icon,
    KindLabel,
    ListingHorizontalCard,
    LoadFailure,
    LoadingState,
    MarketLink,
    MoneyPipe,
    MovingList,
    OfferAnswer,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './offer-page.html',
  styleUrl: './offer-page.scss',
})
export class OfferPage {
  protected readonly offerKind = OFFER_KIND;
  private readonly store = inject(OffersStore);
  private readonly actions = inject(Actions);

  protected readonly id = injectRouteId();
  protected readonly offer = this.store.one(this.id);
  private readonly found = computed(() =>
    this.offer.hasValue() ? this.offer.value() : undefined,
  );
  protected readonly listing = this.store.listing(
    () => this.found()?.listingId,
  );
  protected readonly talk = computed(() => {
    const offer = this.found();
    return offer ? offerTalk(offer) : [];
  });
  protected readonly news = computed(() => {
    const offer = this.found();
    return offer ? offerNews(offer) : '';
  });
  /** While somebody waits for an answer, or others wait for them. */
  protected readonly until = computed(() => {
    const offer = this.found();
    return offer && OFFER_KIND.isOpen(offer) && !isOfferTooLate(offer)
      ? offer.expiresAt
      : undefined;
  });
  protected readonly canAsk = computed(() =>
    this.actions.isAvailable('message.start'),
  );
  protected readonly work = new Attempt();

  constructor() {
    describePage(() => ({
      title: this.found()?.listingName ?? 'Offer',
      isPrivate: true,
    }));
  }

  protected answer(offer: Offer, status: OfferStatus): Promise<boolean> {
    return this.work.run(async () =>
      this.offer.set(await this.store.move(offer, status)),
    );
  }

  protected ask({ listingId }: Offer): void {
    void this.actions.run({ name: 'message.start', params: { listingId } });
  }
}
