import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';
import { Shipment } from '@marketplace/entities/shipment/model';

/** What there is to know about this delivery. */
@Component({
  selector: 'shipping-desk-tracking-timeline-page-story',
  imports: [DatePipe, TextPipe, Timeline, TimelineItem],
  template: `
    <section>
      <h2>{{ 'Where it was' | text }}</h2>
      <ds-timeline [label]="'Where it was' | text">
        @for (event of shipment().events; track $index) {
          <ds-timeline-item
            [heading]="event.text + ', ' + event.place"
            [time]="event.at | date"
            [dateTime]="event.at"
            state="done"
          />
        }
      </ds-timeline>
    </section>
  `,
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
  `,
})
export class TrackingTimelinePageStory {
  readonly shipment = input.required<Shipment>();
}
