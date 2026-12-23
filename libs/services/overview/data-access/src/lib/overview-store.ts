import { ResourceRef, Service, inject, signal } from '@angular/core';
import { ApiClient, Page, reloadOn } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Session } from '@marketplace/core/session/util';
import { BookingLoader } from '@marketplace/entities/booking/data-access';
import { Booking } from '@marketplace/entities/booking/model';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import {
  QuoteLoader,
  QuoteRepository,
} from '@marketplace/entities/quote/data-access';
import { Quote } from '@marketplace/entities/quote/model';

/** More than anybody has at the same time. */
const ALL = 100;

/** What somebody asked for around what they buy, and what they were offered. */
@Service()
export class OverviewStore {
  private readonly quotes = inject(QuoteLoader);
  private readonly bookings = inject(BookingLoader);
  private readonly listings = inject(ListingLoader);
  private readonly repository = inject(QuoteRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly session = inject(Session);
  private readonly version = signal(0);

  /** Only their own, also for people who may see everybody's. */
  offers(): ResourceRef<Page<Quote> | undefined> {
    const found = this.quotes.list(() => {
      const customerId = this.session.user()?.id;
      return customerId
        ? { filters: { customerId }, sort: '-createdAt', pageSize: ALL }
        : undefined;
    });
    return reloadOn(found, this.version);
  }

  offer(id: () => string | undefined): ResourceRef<Quote | undefined> {
    return this.quotes.one(id);
  }

  /** What an offer is about, when it is about something here. */
  listing(offer: () => Quote | undefined): ResourceRef<Listing | undefined> {
    return this.listings.one(() => offer()?.listingId);
  }

  /** What others would do the same for: to compare before somebody says yes. */
  sameFor(
    offer: () => Quote | undefined,
  ): ResourceRef<Page<Quote> | undefined> {
    const found = this.quotes.list(() => {
      const one = offer();
      return one?.listingId
        ? {
            filters: {
              customerId: one.customerId,
              kind: one.kind,
              listingId: one.listingId,
            },
            pageSize: ALL,
          }
        : undefined;
    });
    return reloadOn(found, this.version);
  }

  /** Days somebody comes by or is expected. */
  appointments(): ResourceRef<Page<Booking> | undefined> {
    return this.booked('appointment');
  }

  /** What they borrow for some days. */
  rentals(): ResourceRef<Page<Booking> | undefined> {
    return this.booked('stay,reservation');
  }

  private booked(kind: string): ResourceRef<Page<Booking> | undefined> {
    return this.bookings.list(() => {
      const guestId = this.session.user()?.id;
      return guestId
        ? {
            filters: { guestId, kind },
            sort: 'startsAt',
            pageSize: ALL,
          }
        : undefined;
    });
  }

  async accept(offer: Quote): Promise<Quote> {
    return this.answer(offer, 'accepted');
  }

  /** Whoever made the offer learns why. */
  async decline(offer: Quote, why: string): Promise<Quote> {
    const declined = await this.answer(offer, 'declined');
    await this.api.post(
      `markets/${this.market.configuration().market}/requests`,
      {
        kind: 'services/overview/declined',
        about: offer.id,
        answers: { why },
      },
    );
    return declined;
  }

  private async answer(
    offer: Quote,
    status: 'accepted' | 'declined',
  ): Promise<Quote> {
    const answered = await this.repository.change(offer.id, { status });
    this.version.update((version) => version + 1);
    return answered;
  }
}
