import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Booking } from '@marketplace/entities/booking/model';

import { BookingTitlePipe } from '../booking-title-pipe';

/** What happened to one booking and what is still ahead, from its dates. */
@Component({
  selector: 'entity-booking-activity',
  imports: [BookingTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './booking-activity.html',
  styleUrl: './booking-activity.scss',
})
export class BookingActivity {
  readonly booking = input.required<Booking>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Starts', at: this.booking().startsAt },
      { label: 'Ends', at: this.booking().endsAt },
      { label: 'Booked', at: this.booking().bookedAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
