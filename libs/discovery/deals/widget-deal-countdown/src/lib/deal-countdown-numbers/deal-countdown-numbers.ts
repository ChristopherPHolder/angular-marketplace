import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Promotion } from '@marketplace/entities/promotion/model';
import { PromotionTitlePipe } from '@marketplace/entities/promotion/ui';
import { TimeLeft } from '../time-left';

/** Days, hours and minutes in boxes. */
@Component({
  selector: 'discovery-deal-countdown-numbers',
  imports: [NumberPipe, PromotionTitlePipe, TextPipe],
  template: `<strong>{{ promotion() | promotionTitle }}</strong>
    <div
      class="boxes"
      role="timer"
      [attr.aria-label]="
        (time().days
          ? '{days} days and {hours} hours left'
          : '{hours} hours and {minutes} minutes left'
        )
          | text
            : {
                days: time().days,
                hours: time().hours,
                minutes: time().minutes,
              }
      "
    >
      <span
        ><b>{{ time().days | number: { minimumIntegerDigits: 2 } }}</b>
        {{ 'days' | text }}</span
      >
      <span
        ><b>{{ time().hours | number: { minimumIntegerDigits: 2 } }}</b>
        {{ 'hours' | text }}</span
      >
      <span
        ><b>{{ time().minutes | number: { minimumIntegerDigits: 2 } }}</b>
        {{ 'minutes' | text }}</span
      >
    </div>`,
  styles: `
    strong {
      display: block;
      margin-block-end: calc(var(--space) * 3);
    }
    .boxes {
      display: flex;
      gap: calc(var(--space) * 3);
    }
    .boxes span {
      display: grid;
      justify-items: center;
      min-inline-size: 4.5rem;
      padding: calc(var(--space) * 3);
      border-radius: var(--radius);
      background: var(--color-surface);
      box-shadow: inset 0 0 0 1px var(--color-border);
      font-size: 0.8125rem;
    }
    .boxes b {
      font: 700 1.75rem / 1.1 var(--font-heading);
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class DealCountdownNumbers {
  readonly promotion = input.required<Promotion>();
  readonly time = input.required<TimeLeft>();
}
