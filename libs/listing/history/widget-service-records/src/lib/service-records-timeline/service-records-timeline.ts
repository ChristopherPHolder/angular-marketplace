import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';
import { ServiceRecordsOptions } from '../service-records-options';
import { ServiceRecordsRecord } from '../service-records-record';

/** Along a line, in the order it happened. */
@Component({
  selector: 'listing-service-records-timeline',
  imports: [DatePipe, MoneyPipe, TextPipe, Timeline, TimelineItem],
  template: `<ds-timeline [label]="options().title | text">
    @for (row of rows(); track $index) {
      <ds-timeline-item
        [heading]="row.work"
        [time]="row.day | date"
        [dateTime]="row.day"
      >
        <p>
          <span>{{ row.by }}</span>
          <span>{{ { amount: row.cost, currency: currency() } | money }}</span>
        </p>
      </ds-timeline-item>
    }
  </ds-timeline>`,
  styles: `
    p {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 4);
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class ServiceRecordsTimeline {
  readonly options = input.required<ServiceRecordsOptions>();
  readonly rows = input.required<readonly ServiceRecordsRecord[]>();
  readonly currency = input.required<string>();
}
