import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { DayRange } from '@marketplace/toolkit/dates';

/** What is taken, in words, for who plans far ahead. */
@Component({
  selector: 'listing-availability-calendar-list',
  imports: [Badge, DatePipe, TextPipe],
  template: `<ul>
    @for (one of taken(); track one.from) {
      <li>
        <ds-badge tone="warning">{{ 'Taken' | text }}</ds-badge>
        {{ one.from | date }} – {{ one.to | date }}
      </li>
    } @empty {
      <li>{{ 'Free on all days' | text }}</li>
    }
  </ul>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
})
export class AvailabilityCalendarList {
  readonly taken = input.required<readonly DayRange[]>();
}
