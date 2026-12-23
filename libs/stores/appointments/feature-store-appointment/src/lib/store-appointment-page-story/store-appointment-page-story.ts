import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  BOOKING_STATUSES,
  Booking,
  BookingStatus,
} from '@marketplace/entities/booking/model';

const WAY: readonly BookingStatus[] = ['requested', 'confirmed', 'completed'];

/** What there is to know about this booking. */
@Component({
  selector: 'stores-store-appointment-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="booking().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (booking().note; as note) {
      <section>
        <h2>{{ 'Note' | text }}</h2>
        <p>{{ note }}</p>
      </section>
    } `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class StoreAppointmentPageStory {
  readonly booking = input.required<Booking>();

  protected readonly statuses = BOOKING_STATUSES;
  protected readonly way = WAY;
}
