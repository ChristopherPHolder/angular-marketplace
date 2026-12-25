import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Booking, BookingDraft } from '@marketplace/entities/booking/model';
import {
  BookingLoader,
  BookingRepository,
} from '@marketplace/entities/booking/data-access';
import { PaymentsStore } from '@marketplace/purchase/payments/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Holding something for a while. */
@Service()
export class ReservationsStore extends KindStore<Booking, BookingDraft> {
  protected readonly domain = 'purchase/reservations';
  protected readonly loader = inject(BookingLoader);
  protected readonly repository = inject(BookingRepository);
  protected override readonly moves = ['cancelled', 'confirmed'] as const;
  protected override readonly leavesTracesIn = [inject(PaymentsStore)];
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
