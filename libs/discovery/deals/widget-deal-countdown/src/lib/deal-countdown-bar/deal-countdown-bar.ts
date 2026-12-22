import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Progress } from '@marketplace/design-system/progress';
import { Promotion } from '@marketplace/entities/promotion/model';
import { PromotionTitlePipe } from '@marketplace/entities/promotion/ui';
import { TimeLeft } from '../time-left';

/** A bar that gets shorter the closer the end is. */
@Component({
  selector: 'discovery-deal-countdown-bar',
  imports: [Progress, PromotionTitlePipe, TextPipe],
  template: `<div class="line">
      <strong>{{ promotion() | promotionTitle }}</strong>
      <span>{{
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
      }}</span>
    </div>
    <ds-progress
      tone="warning"
      [label]="promotion() | promotionTitle"
      [value]="share()"
      [valueText]="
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
    />`,
  styles: `
    .line {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: calc(var(--space) * 2);
      margin-block-end: calc(var(--space) * 2);
    }
  `,
})
export class DealCountdownBar {
  readonly promotion = input.required<Promotion>();
  readonly time = input.required<TimeLeft>();

  /** What is left of the whole time, in percent. */
  protected readonly share = computed(() => {
    const { startsAt, endsAt } = this.promotion();
    const whole = Date.parse(endsAt) - Date.parse(startsAt);
    return whole > 0
      ? Math.min(100, (this.time().milliseconds / whole) * 100)
      : 0;
  });
}
