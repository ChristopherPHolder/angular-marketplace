import { Component, input, output } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { ViewingSlotsDay, ViewingSlotsMoment } from '../viewing-slots-day';

/** A column for each day with its free times. */
@Component({
  selector: 'listing-viewing-slots-full',
  imports: [Button, DatePipe, TextPipe],
  template: `<ol>
    @for (one of days(); track one.day) {
      <li>
        <time [attr.datetime]="one.day">{{ one.day | date }}</time>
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
        } @empty {
          <small>{{ 'Nothing free' | text }}</small>
        }
      </li>
    }
  </ol>`,
  styles: `
    ol {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ol {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(6.5rem, 1fr));
      gap: calc(var(--space) * 4) calc(var(--space) * 3);
    }
    li {
      display: grid;
      align-content: start;
      gap: calc(var(--space) * 2);
    }
    time {
      font-weight: 600;
      text-align: center;
    }
    small {
      color: var(--color-text-muted);
      text-align: center;
    }
  `,
})
export class ViewingSlotsFull {
  readonly days = input.required<readonly ViewingSlotsDay[]>();
  readonly moment = input.required<ViewingSlotsMoment | undefined>();
  readonly picked = output<ViewingSlotsMoment>();

  protected isPicked(day: string, time: string): boolean {
    const moment = this.moment();
    return moment?.day === day && moment.time === time;
  }
}
