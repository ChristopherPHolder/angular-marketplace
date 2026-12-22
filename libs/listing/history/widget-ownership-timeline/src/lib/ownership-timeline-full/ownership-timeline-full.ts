import { Component, input } from '@angular/core';
import { DatePipe } from '@marketplace/core/localization/ui';
import { OwnershipTimelineRecord } from '../ownership-timeline-record';

/** The first one large, because it says the most, and the others below it. */
@Component({
  selector: 'listing-ownership-timeline-full',
  imports: [DatePipe],
  template: `<ol>
    @for (row of rows(); track $index) {
      <li [class.first]="$first">
        <strong>{{ row.who }}</strong>
        <p>
          <span
            ><time [attr.datetime]="row.since">{{
              row.since | date
            }}</time></span
          >
          <span>{{ row.why }}</span>
        </p>
      </li>
    }
  </ol>`,
  styles: `
    ol {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: calc(var(--space) * 1) calc(var(--space) * 5);
      padding-block: calc(var(--space) * 3);
      border-block-end: 1px solid var(--color-border);
    }
    .first {
      display: block;
      padding: calc(var(--space) * 5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    .first strong {
      font: 600 1.25rem var(--font-heading);
    }
    p {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 4);
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class OwnershipTimelineFull {
  readonly rows = input.required<readonly OwnershipTimelineRecord[]>();
}
