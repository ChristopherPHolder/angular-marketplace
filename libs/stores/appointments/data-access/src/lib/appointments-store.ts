import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Booking, BookingDraft } from '@marketplace/entities/booking/model';
import {
  BookingLoader,
  BookingRepository,
} from '@marketplace/entities/booking/data-access';
import { StoreLoader } from '@marketplace/entities/store/data-access';

/** Visits people arranged. */
@Service()
export class AppointmentsStore extends KindStore<Booking, BookingDraft> {
  protected readonly domain = 'stores/appointments';
  protected readonly loader = inject(BookingLoader);
  protected readonly repository = inject(BookingRepository);
  protected override readonly moves = [
    'confirmed',
    'declined',
    'cancelled',
  ] as const;
  readonly stores = moreOf(StoreLoader);
  readonly shop = oneOf(StoreLoader);
}
