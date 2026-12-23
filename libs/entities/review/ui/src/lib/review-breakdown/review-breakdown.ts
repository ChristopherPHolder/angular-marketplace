import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { REVIEW_STATUSES, Review } from '@marketplace/entities/review/model';

/** How many reviews there are of each kind and what they add up to. */
@Component({
  selector: 'entity-review-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './review-breakdown.html',
  styleUrl: './review-breakdown.scss',
})
export class ReviewBreakdown {
  readonly reviews = input.required<readonly Review[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      REVIEW_STATUSES;
    const all = this.reviews();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.helpful ?? 0), 0),
      };
    });
  });
}
