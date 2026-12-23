import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Promotion } from '@marketplace/entities/promotion/model';

import { PromotionTitlePipe } from '../promotion-title-pipe';

/** What happened to one promotion and what is still ahead, from its dates. */
@Component({
  selector: 'entity-promotion-activity',
  imports: [DatePipe, NumberPipe, PromotionTitlePipe, TextPipe],
  templateUrl: './promotion-activity.html',
  styleUrl: './promotion-activity.scss',
})
export class PromotionActivity {
  readonly promotion = input.required<Promotion>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Starts', at: this.promotion().startsAt },
      { label: 'Ends', at: this.promotion().endsAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
