import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';
import { Shipment } from '@marketplace/entities/shipment/model';

/** Where it was, from one stop to the next. */
@Component({
  selector: 'entity-shipment-inside',
  imports: [DatePipe, TextPipe, Timeline, TimelineItem],
  template: `<h2>{{ 'Where it was' | text }}</h2>
    <ds-timeline [label]="'Where it was' | text">
      @for (event of shipment().events; track $index) {
        <ds-timeline-item
          state="done"
          [heading]="event.text + ', ' + event.place"
          [time]="event.at | date"
          [dateTime]="event.at"
        />
      }
    </ds-timeline>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
  `,
})
export class ShipmentInside {
  readonly shipment = input.required<Shipment>();
}
