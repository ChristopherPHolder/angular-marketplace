import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Select } from '@marketplace/design-system/select';
import { ViewingSlotsDay, ViewingSlotsMoment } from '../viewing-slots-day';

/** Two lists: first the day, then the time. */
@Component({
  selector: 'listing-viewing-slots-compact',
  imports: [DatePipe, Select, TextPipe],
  template: `<div class="lists">
    <select dsSelect [attr.aria-label]="'Day' | text" [(value)]="day">
      @for (one of days(); track one.day) {
        <option [value]="one.day">{{ one.day | date }}</option>
      }
    </select>
    <select
      dsSelect
      [attr.aria-label]="'Time' | text"
      [value]="moment()?.time ?? ''"
      (valueChange)="picked.emit({ day: day(), time: $event })"
    >
      <option value="" disabled>{{ 'Time' | text }}</option>
      @for (time of times(); track time) {
        <option [value]="time">{{ time }}</option>
      }
    </select>
  </div>`,
  styles: `
    .lists {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }
    select {
      flex: 1 1 8rem;
    }
  `,
})
export class ViewingSlotsCompact {
  readonly days = input.required<readonly ViewingSlotsDay[]>();
  readonly moment = input.required<ViewingSlotsMoment | undefined>();
  readonly picked = output<ViewingSlotsMoment>();

  protected readonly day = linkedSignal(() => this.days()[0].day);
  protected readonly times = computed(
    () => this.days().find(({ day }) => day === this.day())?.times ?? [],
  );
}
