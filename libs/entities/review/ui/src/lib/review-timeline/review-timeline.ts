import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Review } from '@marketplace/entities/review/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ReviewTitlePipe } from '../review-title-pipe';

/** Reviews in the order of written, month by month. */
@Component({
  selector: 'entity-review-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, ReviewTitlePipe, TextPipe],
  templateUrl: './review-timeline.html',
  styleUrl: './review-timeline.scss',
})
export class ReviewTimeline {
  readonly reviews = input.required<readonly Review[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.reviews()
      .filter((one) => one.writtenAt)
      .sort((a, b) => (a.writtenAt ?? '').localeCompare(b.writtenAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Review[]>();
    for (const one of dated) {
      const month = (one.writtenAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
