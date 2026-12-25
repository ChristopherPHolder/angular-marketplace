import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Booking, BookingDraft } from '@marketplace/entities/booking/model';
import {
  BookingLoader,
  BookingRepository,
} from '@marketplace/entities/booking/data-access';
import { AvailabilityStore } from '@marketplace/listing/availability/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Seeing it before buying it. */
@Service()
export class ViewingsStore extends KindStore<Booking, BookingDraft> {
  protected readonly domain = 'listing/viewings';
  protected readonly loader = inject(BookingLoader);
  protected readonly repository = inject(BookingRepository);
  protected override readonly moves = [
    'confirmed',
    'declined',
    'cancelled',
  ] as const;
  protected override readonly leavesTracesIn = [inject(AvailabilityStore)];
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
