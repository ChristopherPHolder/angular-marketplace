import {
  ResourceRef,
  Service,
  inject,
  resource,
  untracked,
} from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { BookingLoader } from '@marketplace/entities/booking/data-access';
import { Booking } from '@marketplace/entities/booking/model';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import {
  Handover,
  HandoverMark,
  HandoverMoment,
} from '@marketplace/services/rentals/util';

export interface SignedCheck {
  readonly moment: HandoverMoment;
  readonly marks: readonly HandoverMark[];
  readonly pictures: number;
}

/** Things that go to somebody for a while, and come back. */
@Service()
export class RentalStore {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly bookings = inject(BookingLoader);
  private readonly listings = inject(ListingLoader);

  booking(id: () => string | undefined): ResourceRef<Booking | undefined> {
    return this.bookings.one(id);
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listings.one(id);
  }

  handover(id: () => string | undefined): ResourceRef<Handover | undefined> {
    return resource({
      id: `rental-handover:${untracked(id)}`,
      params: id,
      loader: ({ params }) => this.api.get<Handover>(this.pathTo(params)),
    });
  }

  /** Signed by both. Nobody changes it afterwards. */
  sign(bookingId: string, check: SignedCheck): Promise<Handover> {
    return this.api.post<Handover>(this.pathTo(bookingId), check);
  }

  private pathTo(bookingId: string): string {
    const { market } = this.market.configuration();
    return `markets/${market}/areas/services/rentals/${bookingId}/handover`;
  }
}
