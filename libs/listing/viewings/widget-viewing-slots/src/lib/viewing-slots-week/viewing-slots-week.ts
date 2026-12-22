import { Component, input, output } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Tab, Tabs } from '@marketplace/design-system/tabs';
import { ViewingSlotsDay, ViewingSlotsMoment } from '../viewing-slots-day';
import { ViewingSlotsOptions } from '../viewing-slots-options';

/** The days as tabs, for many times on few days. */
@Component({
  selector: 'listing-viewing-slots-week',
  imports: [Button, DatePipe, Tab, Tabs, TextPipe],
  template: `<ds-tabs look="boxed" [label]="options().title | text">
    @for (one of days(); track one.day) {
      <ds-tab
        [value]="one.day"
        [label]="one.day | date"
        [badge]="one.times.length"
      >
        <div class="times">
          @for (time of one.times; track time) {
            <button
              type="button"
              dsButton
              size="small"
              [variant]="isPicked(one.day, time) ? 'primary' : 'secondary'"
              [attr.aria-pressed]="isPicked(one.day, time)"
              (click)="picked.emit({ day: one.day, time })"
            >
              {{ time }}
            </button>
          }
        </div>
      </ds-tab>
    }
  </ds-tabs>`,
  styles: `
    .times {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(5rem, 1fr));
      gap: calc(var(--space) * 2);
      padding-block: calc(var(--space) * 4);
    }
  `,
})
export class ViewingSlotsWeek {
  readonly options = input.required<ViewingSlotsOptions>();
  readonly days = input.required<readonly ViewingSlotsDay[]>();
  readonly moment = input.required<ViewingSlotsMoment | undefined>();
  readonly picked = output<ViewingSlotsMoment>();

  protected isPicked(day: string, time: string): boolean {
    const moment = this.moment();
    return moment?.day === day && moment.time === time;
  }
}
