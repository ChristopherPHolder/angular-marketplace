import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Progress } from '@marketplace/design-system/progress';
import { Booking, BookingStatus } from '@marketplace/entities/booking/model';
import {
  BookingLabel,
  BookingTitlePipe,
} from '@marketplace/entities/booking/ui';
import { ViewingReminderOptions } from '../viewing-reminder-options';

/** Only the way, as a bar that fills up. */
@Component({
  selector: 'listing-viewing-reminder-way',
  imports: [BookingLabel, BookingTitlePipe, Progress, TextPipe],
  template: `<div class="line">
      <strong>{{ one() | bookingTitle }}</strong>
      <entity-booking-label [booking]="one()" />
    </div>
    <ds-progress
      [label]="options().title | text"
      [value]="place()"
      [max]="way.length"
      [valueText]="
        'Step {number} of {count}'
          | text: { number: place(), count: way.length }
      "
    />
    <small>{{
      'Step {number} of {count}' | text: { number: place(), count: way.length }
    }}</small>`,
  styles: `
    .line {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: calc(var(--space) * 2);
      margin-block-end: calc(var(--space) * 2);
    }
    small {
      color: var(--color-text-muted);
    }
  `,
})
export class ViewingReminderWay {
  readonly options = input.required<ViewingReminderOptions>();
  readonly one = input.required<Booking>();

  protected readonly way: readonly BookingStatus[] = [
    'requested',
    'confirmed',
    'completed',
  ];
  protected readonly place = computed(
    () => this.way.indexOf(this.one().status) + 1,
  );
}
