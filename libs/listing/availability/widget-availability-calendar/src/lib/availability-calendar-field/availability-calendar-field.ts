import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { DateRangePicker } from '@marketplace/design-system/date-range-picker';
import { Day, DayRange } from '@marketplace/toolkit/dates';
import { AvailabilityCalendarOptions } from '../availability-calendar-options';
import { AvailabilityCalendarStay } from '../availability-calendar-stay';

/** A field that opens a calendar, for a form or a search. */
@Component({
  selector: 'listing-availability-calendar-field',
  imports: [DateRangePicker, TextPipe],
  template: `<ds-date-range-picker
    [language]="language()"
    [earliest]="today()"
    [unavailable]="isTaken()"
    [label]="options().title | text"
    [fromLabel]="'From' | text"
    [toLabel]="'Until' | text"
    [openLabel]="'Open the calendar' | text"
    [previousLabel]="'Previous month' | text"
    [nextLabel]="'Next month' | text"
    [value]="stay()"
    (valueChange)="choose($event)"
  />`,
})
export class AvailabilityCalendarField {
  readonly options = input.required<AvailabilityCalendarOptions>();
  readonly stay = input.required<AvailabilityCalendarStay | null>();
  readonly isTaken = input.required<(day: Day) => boolean>();
  readonly today = input.required<Day>();
  readonly language = input.required<string>();
  readonly picked = output<Day>();

  protected choose(stay: DayRange | null): void {
    if (!stay) return;
    this.picked.emit(stay.from);
    if (stay.to) this.picked.emit(stay.to);
  }
}
