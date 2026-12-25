import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Booking, BookingDraft } from '@marketplace/entities/booking/model';
import {
  BookingLoader,
  BookingRepository,
} from '@marketplace/entities/booking/data-access';
import { AssetLoader } from '@marketplace/entities/asset/data-access';

/** What is free, what is taken, and when. */
@Service()
export class AvailabilityCalendarStore extends KindStore<
  Booking,
  BookingDraft
> {
  protected readonly domain = 'rentals/availability-calendar';
  protected readonly loader = inject(BookingLoader);
  protected readonly repository = inject(BookingRepository);
  protected override readonly moves = [
    'confirmed',
    'declined',
    'cancelled',
    'missed',
  ] as const;
  readonly assets = moreOf(AssetLoader);
  readonly asset = oneOf(AssetLoader);
}
