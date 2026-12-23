import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Booking } from '@marketplace/entities/booking/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BookingTitlePipe } from '../booking-title-pipe';

/** Bookings gathered by meeting point. */
@Component({
  selector: 'entity-booking-places',
  imports: [BookingTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './booking-places.html',
  styleUrl: './booking-places.scss',
})
export class BookingPlaces {
  readonly bookings = input.required<readonly Booking[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly search = signal('');
  protected readonly places = computed(() => {
    const wanted = this.search().trim().toLowerCase();
    const groups = new Map<string, Booking[]>();
    for (const one of this.bookings()) {
      const name = one.place ?? '';
      groups.set(name, [...(groups.get(name) ?? []), one]);
    }
    return [...groups]
      .map(([name, all]) => ({ name, all }))
      .filter(({ name }) => name.toLowerCase().includes(wanted))
      .sort((a, b) => b.all.length - a.all.length);
  });
}
