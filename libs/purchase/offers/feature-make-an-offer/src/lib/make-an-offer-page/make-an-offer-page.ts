import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingHorizontalCard } from '@marketplace/entities/listing/ui';
import {
  amountOnTheTable,
  isOfferTooLate,
} from '@marketplace/entities/offer/model';
import { OffersStore } from '@marketplace/purchase/offers/data-access';
import { offerNews } from '@marketplace/purchase/offers/util';
import { OfferForm, WrittenOffer } from '../offer-form/offer-form';

/** How long the seller has to answer, in milliseconds. */
const TIME_TO_ANSWER = 2 * 86_400_000;

/** Saying what one would pay for something. One offer at a time for each thing. */
@Component({
  selector: 'purchase-make-an-offer-page',
  imports: [
    Alert,
    Button,
    EmptyState,
    ListingHorizontalCard,
    LoadFailure,
    LoadingState,
    MarketLink,
    MoneyPipe,
    OfferForm,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './make-an-offer-page.html',
  styles: `
    ds-alert {
      display: block;
      margin-block-end: calc(var(--space) * 4);
    }
    .running {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 3);
    }
    .running h2,
    .running p {
      margin: 0;
    }
    .running h2 {
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
  `,
})
export class MakeAnOfferPage {
  private readonly store = inject(OffersStore);
  private readonly session = inject(Session);
  private readonly navigation = inject(Navigation);
  private readonly query = toSignal(inject(ActivatedRoute).queryParamMap, {
    requireSync: true,
  });

  protected readonly listingId = computed(
    () => this.query().get('listingId') || undefined,
  );
  protected readonly listing = this.store.listing(this.listingId);
  private readonly offers = this.store.list(() => {
    const listingId = this.listingId();
    return listingId
      ? {
          filters: { listingId, status: 'open,countered,accepted' },
          pageSize: 5,
        }
      : undefined;
  });
  /** Two offers for the same thing would only confuse the seller. */
  protected readonly running = computed(() => {
    const offers = this.offers.hasValue() ? this.offers.value().items : [];
    const offer = offers.find((one) => !isOfferTooLate(one));
    return (
      offer && {
        id: offer.id,
        amount: amountOnTheTable(offer),
        news: offerNews(offer),
      }
    );
  });
  /** The form doesn't come and go while nobody knows whether there is one. */
  protected readonly isKnown = computed(
    () => this.offers.hasValue() || !!this.offers.error(),
  );
  protected readonly sending = new Attempt();

  constructor() {
    describePage(() => ({ title: 'Make an offer', isPrivate: true }));
  }

  protected isOpenToOffers({ saleMode, status }: Listing): boolean {
    return saleMode === 'offers' && status === 'live';
  }

  protected send(
    listing: Listing,
    { amount, message }: WrittenOffer,
  ): Promise<boolean> {
    return this.sending.run(async () => {
      const { id } = await this.store.add({
        listingId: listing.id,
        sellerId: listing.sellerId,
        buyerId: this.session.user()?.id ?? '',
        amount: { ...listing.price, amount },
        expiresAt: new Date(Date.now() + TIME_TO_ANSWER).toISOString(),
        ...(message && { message }),
      });
      // Going back leads to the listing, not to a form that was sent.
      await this.navigation.open(`purchase/offers/offer/${id}`, {
        replaceUrl: true,
      });
    });
  }
}
