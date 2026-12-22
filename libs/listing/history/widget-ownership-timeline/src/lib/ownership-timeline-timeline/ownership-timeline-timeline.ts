import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';
import { OwnershipTimelineOptions } from '../ownership-timeline-options';
import { OwnershipTimelineRecord } from '../ownership-timeline-record';

/** Along a line, in the order it happened. */
@Component({
  selector: 'listing-ownership-timeline-timeline',
  imports: [DatePipe, TextPipe, Timeline, TimelineItem],
  template: `<ds-timeline [label]="options().title | text">
    @for (row of rows(); track $index) {
      <ds-timeline-item
        [heading]="row.who"
        [time]="row.since | date"
        [dateTime]="row.since"
      >
        <p>
          <span>{{ row.why }}</span>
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
export class OwnershipTimelineTimeline {
  readonly options = input.required<OwnershipTimelineOptions>();
  readonly rows = input.required<readonly OwnershipTimelineRecord[]>();
}
