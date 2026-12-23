import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';
import { ShipmentEvent } from '@marketplace/entities/shipment/model';
import { eventsByDay } from '@marketplace/orders/delivery/util';

/** Everything the carrier told us, day by day, with the newest on top. */
@Component({
  selector: 'orders-parcel-events',
  imports: [DatePipe, TextPipe, Timeline, TimelineItem],
  template: `<h2>{{ 'Where it was' | text }}</h2>
    @for (day of days(); track day.day) {
      <h3>{{ day.day | date }}</h3>
      <ds-timeline [label]="day.day | date">
        @for (event of day.events; track $index) {
          <ds-timeline-item
            [heading]="event.text | text"
            [time]="event.at.slice(11, 16)"
            [dateTime]="event.at"
            [state]="event === newest() ? 'current' : 'done'"
            [stateLabel]="(event === newest() ? 'Now' : 'Done') | text"
            >{{ event.place }}</ds-timeline-item
          >
        }
      </ds-timeline>
    } @empty {
      <p>{{ 'The carrier hasn’t told us anything yet.' | text }}</p>
    }`,
  styles: `
    h2 {
      margin: 0;
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
    h3 {
      margin: calc(var(--space) * 5) 0 calc(var(--space) * 3);
      color: var(--color-text-muted);
      font: 600 1rem / 1.3 var(--font-body);
    }
  `,
})
export class ParcelEvents {
  readonly events = input.required<readonly ShipmentEvent[]>();

  protected readonly days = computed(() => eventsByDay(this.events()));
  protected readonly newest = computed(() => this.days()[0]?.events[0]);
}
