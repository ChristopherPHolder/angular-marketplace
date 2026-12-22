import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';
import { Booking } from '@marketplace/entities/booking/model';

/** Everything about a booking that has a date. */
const momentsOf = (
  booking: Booking,
): readonly { readonly label: string; readonly at: string | undefined }[] => [
  { label: 'Starts', at: booking.startsAt },
  { label: 'Ends', at: booking.endsAt },
  { label: 'Booked', at: booking.bookedAt },
];

/** When things happened, and when they will. The next one stands out. */
@Component({
  selector: 'listing-viewing-page-history',
  imports: [DatePipe, TextPipe, Timeline, TimelineItem],
  template: `<h2>{{ 'What happened when' | text }}</h2>
    <ds-timeline [label]="'What happened when' | text">
      @for (moment of moments(); track moment.label) {
        <ds-timeline-item
          [heading]="moment.label | text"
          [time]="moment.at | date"
          [dateTime]="moment.at"
          [state]="moment.state"
        />
      }
    </ds-timeline>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
  `,
})
export class ViewingPageHistory {
  readonly booking = input.required<Booking>();

  protected readonly moments = computed(() => {
    const now = Date.now();
    const known = momentsOf(this.booking())
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isPast: Date.parse(at) <= now }] : [],
      )
      .sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
    const next = known.find(({ isPast }) => !isPast);
    return known.map((moment) => ({
      ...moment,
      state: moment.isPast
        ? ('done' as const)
        : moment === next
          ? ('current' as const)
          : ('upcoming' as const),
    }));
  });
}
