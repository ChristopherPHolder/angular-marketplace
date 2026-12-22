import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Promotion } from '@marketplace/entities/promotion/model';
import { PromotionTitlePipe } from '@marketplace/entities/promotion/ui';
import { TimeLeft } from '../time-left';

/** Like the board at an old station. */
@Component({
  selector: 'discovery-deal-countdown-flip-clock',
  imports: [NumberPipe, PromotionTitlePipe, TextPipe],
  template: `<strong>{{ promotion() | promotionTitle }}</strong>
    <div
      class="flip"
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
    .flip {
      display: flex;
      gap: calc(var(--space) * 4);
    }
    .flip span {
      display: grid;
      justify-items: center;
      gap: var(--space);
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }
    .flip b {
      padding: calc(var(--space) * 2) calc(var(--space) * 3);
      border-radius: calc(var(--radius) / 2);
      background: linear-gradient(
        var(--color-text) 49%,
        transparent 49%,
        transparent 51%,
        var(--color-text) 51%
      );
      color: var(--color-background);
      font: 700 2.25rem / 1.1 var(--font-heading);
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class DealCountdownFlipClock {
  readonly promotion = input.required<Promotion>();
  readonly time = input.required<TimeLeft>();
}
