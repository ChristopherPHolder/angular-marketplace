import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Calendar } from '@marketplace/design-system/calendar';
import { Icon } from '@marketplace/design-system/icon';
import { Day } from '@marketplace/toolkit/dates';
import { AvailabilityCalendarStay } from '../availability-calendar-stay';

/** From when on it is free, and the calendar on asking. */
@Component({
  selector: 'listing-availability-calendar-compact',
  imports: [Calendar, Icon, TextPipe],
  template: `<details>
    <summary>
      <ds-icon name="calendar" />
      {{ (isTaken()(today()) ? 'Taken today' : 'Free today') | text }}
    </summary>
    <ds-calendar
      [language]="language()"
      [min]="today()"
      [range]="stay()"
      [unavailable]="isTaken()"
      [previousLabel]="'Previous month' | text"
      [nextLabel]="'Next month' | text"
      (picked)="picked.emit($event)"
    />
  </details>`,
  styles: `
    summary {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      min-block-size: 44px;
      cursor: pointer;
      font-weight: 600;
    }
  `,
})
export class AvailabilityCalendarCompact {
  readonly stay = input.required<AvailabilityCalendarStay | null>();
  readonly isTaken = input.required<(day: Day) => boolean>();
  readonly today = input.required<Day>();
  readonly language = input.required<string>();
  readonly picked = output<Day>();
}
