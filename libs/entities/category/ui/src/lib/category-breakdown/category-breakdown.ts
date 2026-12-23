import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  CATEGORY_STATUSES,
  Category,
} from '@marketplace/entities/category/model';

/** How many categories there are of each kind and what they add up to. */
@Component({
  selector: 'entity-category-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './category-breakdown.html',
  styleUrl: './category-breakdown.scss',
})
export class CategoryBreakdown {
  readonly categories = input.required<readonly Category[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      CATEGORY_STATUSES;
    const all = this.categories();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.listings ?? 0), 0),
      };
    });
  });
}
