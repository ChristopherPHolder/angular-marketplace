import { Component, input, output } from '@angular/core';
import { DatePipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { ViewingSlotsDay, ViewingSlotsMoment } from '../viewing-slots-day';

/** One line for each day. */
@Component({
  selector: 'listing-viewing-slots-list',
  imports: [Button, DatePipe],
  template: `<ul>
    @for (one of days(); track one.day) {
      <li>
        <time [attr.datetime]="one.day">{{ one.day | date }}</time>
        <div>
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
      </li>
    }
  </ul>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      grid-template-columns: 7rem 1fr;
      align-items: baseline;
      gap: calc(var(--space) * 3);
      padding-block: calc(var(--space) * 3);
      border-block-end: 1px solid var(--color-border);
    }
    div {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }
    time {
      font-weight: 600;
    }
  `,
})
export class ViewingSlotsList {
  readonly days = input.required<readonly ViewingSlotsDay[]>();
  readonly moment = input.required<ViewingSlotsMoment | undefined>();
  readonly picked = output<ViewingSlotsMoment>();

  protected isPicked(day: string, time: string): boolean {
    const moment = this.moment();
    return moment?.day === day && moment.time === time;
  }
}
