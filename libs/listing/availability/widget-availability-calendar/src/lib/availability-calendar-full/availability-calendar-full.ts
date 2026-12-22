import { Component, input, output } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Calendar } from '@marketplace/design-system/calendar';
import { Day, DayRange } from '@marketplace/toolkit/dates';
import { AvailabilityCalendarStay } from '../availability-calendar-stay';

/** A calendar, with what the colours mean beside it. */
@Component({
  selector: 'listing-availability-calendar-full',
  imports: [Calendar, DatePipe, TextPipe],
  template: `<div class="both">
    <ds-calendar
      [language]="language()"
      [min]="today()"
      [range]="stay()"
      [unavailable]="isTaken()"
      [previousLabel]="'Previous month' | text"
      [nextLabel]="'Next month' | text"
      (picked)="picked.emit($event)"
    />
    <ul>
      <li>{{ 'Press the first day, then the last' | text }}</li>
      <li class="taken">{{ 'Taken' | text }}</li>
      @for (one of taken(); track one.from) {
        <li>
          <small>{{ one.from | date }} – {{ one.to | date }}</small>
        </li>
      }
    </ul>
  </div>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .both {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 6);
    }
    ul {
      flex: 1 1 12rem;
    }
    li {
      padding-block: calc(var(--space) / 2);
    }
    .taken {
      color: var(--color-text-muted);
      text-decoration: line-through;
    }
    small {
      color: var(--color-text-muted);
    }
  `,
})
export class AvailabilityCalendarFull {
  readonly taken = input.required<readonly DayRange[]>();
  readonly stay = input.required<AvailabilityCalendarStay | null>();
  readonly isTaken = input.required<(day: Day) => boolean>();
  readonly today = input.required<Day>();
  readonly language = input.required<string>();
  readonly picked = output<Day>();
}
