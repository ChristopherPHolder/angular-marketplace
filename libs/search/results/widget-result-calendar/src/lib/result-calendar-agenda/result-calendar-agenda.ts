import { Component, input } from '@angular/core';
import { DatePipe } from '@marketplace/core/localization/ui';
import { ListingRow } from '@marketplace/entities/listing/ui';
import { ResultDay } from '../result-calendar-widget/result-calendar-widget';

/** Day after day, only those with something on them. */
@Component({
  selector: 'search-result-calendar-agenda',
  imports: [DatePipe, ListingRow],
  template: `<ol>
    @for (one of days(); track one.day) {
      <li>
        <h3>
          <time [attr.datetime]="one.day">{{ one.day | date: 'long' }}</time>
        </h3>
        <ul>
          @for (listing of one.listings; track listing.id) {
            <li>
              <entity-listing-row
                [listing]="listing"
                [link]="'listing/details/' + listing.id"
              />
            </li>
          }
        </ul>
      </li>
    }
  </ol>`,
  styles: `
    ul,
    ol {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ol > li {
      display: grid;
      gap: calc(var(--space) * 3);
      padding-block: calc(var(--space) * 5);
      border-block-start: 1px solid var(--color-border);
    }
    h3 {
      margin: 0;
      font: 600 1rem / 1.3 var(--font-heading);
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
    }
    @container (width >= 48rem) {
      ol > li {
        grid-template-columns: 14rem minmax(0, 1fr);
      }
    }
  `,
})
export class ResultCalendarAgenda {
  readonly days = input.required<readonly ResultDay[]>();
}
