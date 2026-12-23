import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';
import {
  SHIPMENT_STATUSES,
  Shipment,
  ShipmentStatus,
} from '@marketplace/entities/shipment/model';

const WAY: readonly ShipmentStatus[] = [
  'preparing',
  'sent',
  'out-for-delivery',
  'delivered',
];

/** What there is to know about this delivery. */
@Component({
  selector: 'quality-incoming-inspection-page-story',
  imports: [DatePipe, StatusWay, TextPipe, Timeline, TimelineItem],
  template: `<core-status-way
      [status]="shipment().status"
      [statuses]="statuses"
      [way]="way"
    />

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
    </section> `,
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
export class IncomingInspectionPageStory {
  readonly shipment = input.required<Shipment>();

  protected readonly statuses = SHIPMENT_STATUSES;
  protected readonly way = WAY;
}
