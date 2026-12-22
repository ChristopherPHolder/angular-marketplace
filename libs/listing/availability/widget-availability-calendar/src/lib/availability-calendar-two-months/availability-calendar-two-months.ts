import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Calendar } from '@marketplace/design-system/calendar';
import { Day, addMonths } from '@marketplace/toolkit/dates';
import { AvailabilityCalendarStay } from '../availability-calendar-stay';

/** This month and the next beside each other. */
@Component({
  selector: 'listing-availability-calendar-two-months',
  imports: [Calendar, TextPipe],
  template: `<div class="months">
    <ds-calendar
      [language]="language()"
      [min]="today()"
      [range]="stay()"
      [unavailable]="isTaken()"
      [previousLabel]="'Previous month' | text"
      [nextLabel]="'Next month' | text"
      (picked)="picked.emit($event)"
    />
    <ds-calendar
      [language]="language()"
      [min]="nextMonth()"
      [range]="stay()"
      [unavailable]="isTaken()"
      [previousLabel]="'Previous month' | text"
      [nextLabel]="'Next month' | text"
      (picked)="picked.emit($event)"
      [value]="nextMonth()"
    />
  </div>`,
  styles: `
    .months {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
      gap: calc(var(--space) * 6);
    }
  `,
})
export class AvailabilityCalendarTwoMonths {
  readonly stay = input.required<AvailabilityCalendarStay | null>();
  readonly isTaken = input.required<(day: Day) => boolean>();
  readonly today = input.required<Day>();
  readonly language = input.required<string>();
  readonly picked = output<Day>();

  protected readonly nextMonth = computed(
    () => `${addMonths(this.today(), 1).slice(0, 7)}-01`,
  );
}
