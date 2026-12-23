import { ResourceRef, Service, inject, resource } from '@angular/core';
import { ApiError } from '@marketplace/core/api/util';
import { Session } from '@marketplace/core/session/util';
import {
  BookingLoader,
  BookingRepository,
} from '@marketplace/entities/booking/data-access';
import { Booking } from '@marketplace/entities/booking/model';
import { Listing } from '@marketplace/entities/listing/model';
import {
  InspectionReport,
  Visit,
} from '@marketplace/services/inspections/util';
import {
  OfferRequest,
  ServiceDesk,
} from '@marketplace/services/overview/data-access';
import { Day } from '@marketplace/toolkit/dates';

/** Where, when and how thoroughly somebody has a look. */
export interface InspectionWish {
  readonly plan: string;
  readonly listingId: string;
  readonly day: Day;
  /** Such as `09:30`. */
  readonly time: string;
}

/** Visits of somebody who knows what to look at, and what they found. */
@Service()
export class InspectionStore {
  private readonly desk = inject(ServiceDesk);
  private readonly request = inject(OfferRequest);
  private readonly bookings = inject(BookingLoader);
  private readonly repository = inject(BookingRepository);
  private readonly session = inject(Session);

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.desk.listing(id);
  }

  /** When inspectors are somewhere else on this day. */
  visits(
    day: () => Day | undefined,
  ): ResourceRef<readonly Visit[] | undefined> {
    return resource({
      params: day,
      loader: ({ params }) =>
        this.desk.read<readonly Visit[]>('visits', { day: params }),
    });
  }

  /** Nothing when somebody has to sign in first. They come back to their choice. */
  async book(wish: InspectionWish): Promise<Booking | undefined> {
    if (!this.session.isSignedIn()) {
      await this.request.signInFirst();
      return undefined;
    }
    return this.desk.send<Booking>('inspections', wish);
  }

  inspection(id: () => string | undefined): ResourceRef<Booking | undefined> {
    return this.bookings.one(id);
  }

  cancel(id: string): Promise<Booking> {
    return this.repository.change(id, { status: 'cancelled' });
  }

  /** `null` as long as nobody wrote it. */
  report(
    id: () => string | undefined,
  ): ResourceRef<InspectionReport | null | undefined> {
    return resource({
      params: id,
      loader: async ({ params }) => {
        try {
          return await this.desk.read<InspectionReport>(
            `inspections/${params}/report`,
          );
        } catch (error) {
          if (error instanceof ApiError && error.status === 404) return null;
          throw error;
        }
      },
    });
  }
}
